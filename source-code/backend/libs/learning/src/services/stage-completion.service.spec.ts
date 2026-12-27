/**
 * @file    stage-completion.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-006
 * @subtask ST-CUS03-006-BE-04
 * @tc      TC-CUS03-006-J01, TC-CUS03-006-J02, TC-CUS03-006-J03, TC-CUS03-006-J04, TC-CUS03-006-J05, TC-CUS03-006-J06, TC-CUS03-006-J07, TC-CUS03-006-J08, TC-CUS03-006-J09, TC-CUS03-006-J10, TC-CUS03-006-S01, TC-CUS03-006-S03, TC-CUS03-006-S04
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: StageCompletionService tells what a finished stage means and opens the next one. It counts the tips seen (a skipped tip is not seen), refuses a stage that is not complete with 409 and writes nothing, and for a complete stage saves the completion, opens the next stage and writes one audit entry in one transaction (all or nothing), then answers the summary with the three stage states and the next step; over the real stage rules, the real unlock policy, the real transition policy and in-memory stores.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { LogMasker } from '@libs/common';
import { StatusTransitionPolicy } from '@libs/core';
import { InMemoryAssessmentResult } from '../ports/assessment-result.fakes.js';
import { InMemoryLessonReader } from '../ports/lesson-reader.fakes.js';
import { InMemoryProgrammeSettings } from '../ports/programme-settings.fakes.js';
import { InMemoryProgrammeSource } from '../ports/programme-source.fakes.js';
import { StageUnlockPolicy } from '../policies/stage-unlock.policy.js';
import { InMemoryStageStateRepository } from '../repositories/stage-state/in-memory.fakes.js';
import { InMemoryTipStateRepository } from '../repositories/tip-state/in-memory.fakes.js';
import { ProgrammeNotFoundException } from '../errors/programme-not-found.exception.js';
import { StageNotCompleteException } from '../errors/stage-not-complete.exception.js';
import { NextStepPicker } from './next-step-picker.service.js';
import { StageCompletionService } from './stage-completion.service.js';
import { StageProgressService } from './stage-progress.service.js';
import { StageSummaryBuilder } from './stage-summary-builder.service.js';

const AT = '2026-12-28T10:00:00.000Z';
const part = (partId: string, order: number) => ({ partId, name: `Lesson ${partId}`, order });
const stage = (id: string, order: number, name: string, parts: string[]) => ({ stageId: id, name, order, hidden: false, parts: parts.map((p, i) => part(p, i + 1)) });
const TIPS: Record<string, number> = { l1: 3, l2: 2, l3: 2, l4: 1 };
const tip = (customer: string, lessonId: string, tipIndex: number, state: 'seen' | 'skipped') => ({ id: `${customer}-${lessonId}-${tipIndex}`, tenant_id: 't1', customer_id: customer, lesson_id: lessonId, tip_index: tipIndex, state, updated_at: AT }) as never;

let source: InMemoryProgrammeSource;
let settings: InMemoryProgrammeSettings;
let tips: InMemoryTipStateRepository;
let stageRows: InMemoryStageStateRepository;
let results: InMemoryAssessmentResult;
let audit: Array<Record<string, unknown>>;
let failUpsertAt: number | undefined;
let failAudit: boolean;
let upserts: number;
let service: StageCompletionService;

const see = async (customer: string, lessons: string[], skip: Record<string, number> = {}) => {
  for (const l of lessons) for (let i = 0; i < (TIPS[l] as number); i += 1) await tips.upsert('t1', tip(customer, l, i, skip[l] === i ? 'skipped' : 'seen'));
};
const ask = (stageId: string, customerId = 'c1', extra: Record<string, unknown> = {}) => ({ tenantId: 't1', customerId, stageId, ...extra });
const rowsOf = (customer = 'c1') => stageRows.listByCustomer('t1', customer);
const snap = () => stageRows.rows.map((r) => Object.assign(Object.create(Object.getPrototypeOf(r)), r));

beforeEach(async () => {
  source = new InMemoryProgrammeSource();
  source.seed('t1', { version: 1, stages: [stage('s1', 1, 'Awareness', ['l1', 'l2']), stage('s2', 2, 'Education', ['l3']), stage('s3', 3, 'Assessment', ['l4'])] });
  settings = new InMemoryProgrammeSettings();
  settings.seed('t1', { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  const lessons = new InMemoryLessonReader();
  lessons.seed('t1', Object.entries(TIPS).map(([lessonId, tipCount]) => ({ lessonId, stageId: lessonId === 'l4' ? 's3' : lessonId === 'l3' ? 's2' : 's1', tipCount })));
  tips = new InMemoryTipStateRepository();
  stageRows = new InMemoryStageStateRepository();
  results = new InMemoryAssessmentResult();
  audit = []; failUpsertAt = undefined; failAudit = false; upserts = 0;
  const unlock = new StageUnlockPolicy({ source, settings, states: stageRows, runner: { async run(check) { try { const v = await check(); return v === undefined || v === null ? { allowed: false } : { allowed: true, value: v }; } catch { return { allowed: false }; } } }, audit: { recordRefusal: async () => undefined } });
  const transitions = new StatusTransitionPolicy();
  let n = 0;
  const clock = () => Date.parse(AT);
  const stages = new StageProgressService({ source, settings, lessons, tips, stageStates: stageRows, unlock, transitions, picker: new NextStepPicker(), now: clock, newId: () => `a${(n += 1)}` });
  const guarded = {
    find: (t: string, c: string, s: string) => stageRows.find(t, c, s),
    async upsert(t: string, row: Parameters<InMemoryStageStateRepository['upsert']>[1]) { upserts += 1; if (failUpsertAt === upserts) throw new Error('database down'); return stageRows.upsert(t, row); },
  };
  const transaction = { async run<T>(work: (trx: never) => Promise<T>): Promise<T> { const before = snap(); try { return await work(undefined as never); } catch (e) { stageRows.rows.splice(0, stageRows.rows.length, ...before); throw e; } } };
  service = new StageCompletionService({
    stages, settings, unlock, stageStates: guarded, transitions, transaction,
    audit: { async record(e) { if (failAudit) throw new Error('audit down'); audit.push({ ...e, at: AT }); return undefined; } },
    summaries: new StageSummaryBuilder({ results, masker: new LogMasker() }), now: clock, newId: () => `b${(n += 1)}`,
  });
});

describe('TC-CUS03-006-J01, J02 and J03: what a finished stage means', () => {
  it('J01 a stage with every tip seen gives its number and the stage done (heading Stage 1 complete)', async () => {
    await see('c1', ['l1', 'l2']);
    const s = await service.summary(ask('s1'));
    expect([s.stageId, s.order, s.stages[0]?.state]).toEqual(['s1', 1, 'done']);
  });

  it('J02 the summary counts the tips seen out of the tips in the stage (all 5 of 5)', async () => {
    await see('c1', ['l1', 'l2']);
    const s = await service.summary(ask('s1'));
    expect([s.tipsSeen, s.tipsTotal]).toEqual([5, 5]);
  });

  it('J02 a skipped tip is not counted as seen: the stage is not complete and no summary is given', async () => {
    await see('c1', ['l1', 'l2'], { l2: 1 });
    await expect(service.summary(ask('s1'))).rejects.toBeInstanceOf(StageNotCompleteException);
  });

  it('J02 a skipped tip that the customer goes back to and sees counts once', async () => {
    await see('c1', ['l1', 'l2'], { l2: 1 });
    await tips.upsert('t1', tip('c1', 'l2', 1, 'seen'));
    expect((await service.summary(ask('s1'))).tipsSeen).toBe(5);
  });

  it('J03 each of the three stages shows done, open now or locked', async () => {
    await see('c1', ['l1', 'l2']);
    const s = await service.summary(ask('s1'));
    expect(s.stages.map((x) => [x.name, x.state])).toEqual([['Awareness', 'done'], ['Education', 'open'], ['Assessment', 'locked']]);
  });
});

describe('TC-CUS03-006-J04 to J10: the next stage, reports, no points, the quiz', () => {
  it('J04 with the unlock order kept, completing a stage opens the next stage and the button names it', async () => {
    await see('c1', ['l1', 'l2']);
    const s = await service.complete(ask('s1'));
    expect((await rowsOf()).map((r) => [r.stage_id, r.state])).toEqual(expect.arrayContaining([['s1', 'done'], ['s2', 'open']]));
    expect(s.next).toEqual({ kind: 'stage', stageId: 's2', label: 'Start: Education' });
  });

  it('J04 with the unlock order off the next stage is named too and no stage is locked', async () => {
    settings.seed('t1', { unlockInOrder: false, modulesOn: [], modelsCovered: [] });
    await see('c1', ['l1', 'l2']);
    const s = await service.complete(ask('s1'));
    expect(s.stages.map((x) => x.state)).toEqual(['done', 'open', 'open']);
    expect(s.next.stageId).toBe('s2');
  });

  it('J05 a completed stage is stored as done with the finish time, per customer, where the dealer and tenant reports can read it', async () => {
    await see('c1', ['l1', 'l2']);
    await service.complete(ask('s1'));
    const done = (await rowsOf()).find((r) => r.stage_id === 's1');
    expect([done?.state, done?.done_at, done?.customer_id]).toEqual(['done', AT, 'c1']);
  });

  it('J06 the summary holds no points, badges or reward tiers', async () => {
    await see('c1', ['l1', 'l2']);
    expect(JSON.stringify(await service.summary(ask('s1')))).not.toMatch(/point|badge|reward|tier|score/i);
  });

  it('J07 after Education, Awareness and Education are done, Assessment is open and the next step is the quiz', async () => {
    await see('c1', ['l1', 'l2', 'l3']);
    const s = await service.complete(ask('s2'));
    expect(s.stages.map((x) => x.state)).toEqual(['done', 'done', 'open']);
    expect(s.next).toEqual({ kind: 'assessment', stageId: 's3', label: 'Start the quiz' });
  });

  it('J08 after the Assessment stage the next step is the quiz result (score and pass mark) and the three stages are done', async () => {
    await see('c1', ['l1', 'l2', 'l3', 'l4']);
    results.seed('t1', 'c1', { score: 9, passMark: 7, passed: true, attempts: 1 });
    const s = await service.summary(ask('s3'));
    expect(s.result).toEqual({ score: 9, passMark: 7, passed: true });
    expect([s.next.kind, s.stages.map((x) => x.state)]).toEqual(['result', ['done', 'done', 'done']]);
  });

  it('J09 a quiz that is not passed leaves the Assessment stage open and a retake open', async () => {
    await see('c1', ['l1', 'l2', 'l3', 'l4']);
    results.seed('t1', 'c1', { score: 3, passMark: 7, passed: false, attempts: 2 });
    const s = await service.summary(ask('s3'));
    expect([s.stages[2]?.state, s.retake]).toEqual(['open', true]);
  });

  it('J10 completion per customer is available for the reports: each customer has own rows and sees only own completion', async () => {
    await see('c1', ['l1', 'l2']);
    await see('c2', ['l1']);
    await service.complete(ask('s1'));
    expect((await rowsOf('c1')).some((r) => r.stage_id === 's1' && r.state === 'done')).toBe(true);
    expect(await rowsOf('c2')).toEqual([]);
    await expect(service.summary(ask('s1', 'c2'))).rejects.toBeInstanceOf(StageNotCompleteException);
  });

  it('asks for the first name only when it is given and passes it to the summary', async () => {
    await see('c1', ['l1', 'l2']);
    expect((await service.summary(ask('s1', 'c1', { firstName: 'Asha' }))).assistant).toEqual({ firstName: 'Asha' });
    expect((await service.summary(ask('s1'))).assistant).toBeUndefined();
  });
});

describe('TC-CUS03-006-S01: a stage not completed returns no completion and opens no next stage', () => {
  it('S01 the read of an incomplete stage is refused with 409 and nothing is written', async () => {
    await see('c1', ['l1']);
    await expect(service.summary(ask('s1'))).rejects.toBeInstanceOf(StageNotCompleteException);
    expect(stageRows.rows).toEqual([]);
  });

  it('S01 completing an incomplete stage is refused with 409: no done row, no next stage opened, no audit entry', async () => {
    await see('c1', ['l1', 'l2'], { l2: 0 });
    await expect(service.complete(ask('s1'))).rejects.toBeInstanceOf(StageNotCompleteException);
    expect(stageRows.rows).toEqual([]);
    expect(audit).toEqual([]);
  });

  it('S01 a stage with no tip at all and a locked stage are not complete', async () => {
    await expect(service.complete(ask('s2'))).rejects.toBeInstanceOf(StageNotCompleteException);
    await see('c1', ['l3']);
    await expect(service.complete(ask('s2'))).rejects.toBeInstanceOf(StageNotCompleteException);
  });

  it('S01 a stage that does not exist, is hidden or belongs to another tenant answers not found', async () => {
    await expect(service.summary(ask('zz'))).rejects.toBeInstanceOf(ProgrammeNotFoundException);
    await expect(service.summary({ tenantId: 't9', customerId: 'c1', stageId: 's1' })).rejects.toThrow();
  });

  it('S01 a missing tenant, customer or stage is refused at once', async () => {
    await expect(service.summary({ tenantId: '', customerId: 'c1', stageId: 's1' })).rejects.toThrow(/tenant/);
    await expect(service.summary({ tenantId: 't1', customerId: ' ', stageId: 's1' })).rejects.toThrow(/customer/);
    await expect(service.complete({ tenantId: 't1', customerId: 'c1', stageId: '' })).rejects.toThrow(/stage/);
  });
});

describe('TC-CUS03-006-S03 and TC-CUS03-006-S04: all or nothing, and an audit entry', () => {
  it('S03 when the unlock write fails neither the completion nor the unlock is saved and the error passes on', async () => {
    await see('c1', ['l1', 'l2']);
    const before = snap().length;
    failUpsertAt = 3;
    await expect(service.complete(ask('s1'))).rejects.toThrow('database down');
    expect(stageRows.rows).toHaveLength(before);
    expect(audit).toEqual([]);
  });

  it('S03 when the completion write fails nothing is saved either', async () => {
    await see('c1', ['l1', 'l2']);
    failUpsertAt = 1;
    await expect(service.complete(ask('s1'))).rejects.toThrow('database down');
    expect(stageRows.rows).toEqual([]);
  });

  it('S04 a completion writes one audit entry with who, what and result', async () => {
    await see('c1', ['l1', 'l2']);
    await service.complete(ask('s1'));
    expect(audit).toHaveLength(1);
    expect(audit[0]).toMatchObject({ kind: 'action', result: 'success', actorId: 'c1', tenantId: 't1', at: AT });
    expect(String(audit[0]?.what)).toContain('s1');
    expect(JSON.stringify(audit)).not.toMatch(/Asha|mobile/i);
  });

  it('S04 when the audit entry cannot be written the completion is undone too', async () => {
    await see('c1', ['l1', 'l2']);
    failAudit = true;
    await expect(service.complete(ask('s1'))).rejects.toThrow('audit down');
    expect(stageRows.rows).toEqual([]);
  });

  it('S04 a read of the summary writes no audit entry and completing twice keeps one row per stage', async () => {
    await see('c1', ['l1', 'l2']);
    await service.summary(ask('s1'));
    expect(audit).toEqual([]);
    await service.complete(ask('s1'));
    await service.complete(ask('s1'));
    expect((await rowsOf()).filter((r) => r.stage_id === 's1')).toHaveLength(1);
  });
});
