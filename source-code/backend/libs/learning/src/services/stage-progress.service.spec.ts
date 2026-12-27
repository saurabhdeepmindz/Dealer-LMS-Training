/**
 * @file    stage-progress.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-01, ST-CUS03-006-BE-04 (tipCountsOf)
 * @tc      TC-CUS03-002-J01, TC-CUS03-002-J02, TC-CUS03-002-J03, TC-CUS03-002-J04, TC-CUS03-002-J05, TC-CUS03-002-J06, TC-CUS03-002-J07, TC-CUS03-002-J08, TC-CUS03-002-J09, TC-CUS03-002-J10, TC-CUS03-002-J11, TC-CUS03-002-J12, TC-CUS03-002-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: StageProgressService works out each stage's state for a customer from the tips the server holds (a stage is done only when every counted tip of every counted lesson is seen, a skipped tip never counts), opens a stage only when the one before is done (or all when the order is off), names the next step, recalculates the stage when a tip is saved (never from content), leaves a done stage alone, ignores a later-phase module that is switched off, refuses a locked stage on a direct call, and answers ids, names and states only.
 */
import { describe, expect, it } from 'vitest';
import { StatusTransitionPolicy } from '@libs/core';
import { InMemoryLessonReader } from '../ports/lesson-reader.fakes.js';
import { InMemoryProgrammeSettings } from '../ports/programme-settings.fakes.js';
import { InMemoryProgrammeSource } from '../ports/programme-source.fakes.js';
import { isStageRefresh, isStageStates } from '../ports/stage-state.port.js';
import { InMemoryStageStateRepository } from '../repositories/stage-state/in-memory.fakes.js';
import { InMemoryTipStateRepository } from '../repositories/tip-state/in-memory.fakes.js';
import { StageLockedException } from '../errors/stage-locked.exception.js';
import { PolicyLookupException } from '../errors/policy-lookup.exception.js';
import { StageUnlockPolicy } from '../policies/stage-unlock.policy.js';
import { NextStepPicker } from './next-step-picker.service.js';
import { StageProgressService } from './stage-progress.service.js';

const AT = '2026-12-28T10:00:00.000Z';
const part = (partId: string, order: number) => ({ partId, name: `Lesson ${partId}`, order });
const stage = (id: string, order: number, name: string, parts: string[], extra: Record<string, unknown> = {}) => ({ stageId: id, name, order, hidden: false, parts: parts.map((p, i) => part(p, i + 1)), ...extra });
const tip = (lessonId: string, tipIndex: number, state: 'seen' | 'skipped', over: Record<string, unknown> = {}) => ({ id: `${lessonId}-${tipIndex}-${over.customer_id ?? 'c1'}`, tenant_id: 't1', customer_id: 'c1', lesson_id: lessonId, tip_index: tipIndex, state, updated_at: AT, ...over }) as never;
const seenAll = (lessonId: string, n: number) => Array.from({ length: n }, (_, i) => tip(lessonId, i, 'seen'));

interface Options { unlockInOrder?: boolean; modulesOn?: Array<'hazard_scenarios' | 'reaction_time'>; tips?: unknown[]; stageRows?: unknown[] }
const build = async (o: Options = {}) => {
  const source = new InMemoryProgrammeSource();
  source.seed('t1', { version: 4, stages: [stage('s2', 2, 'Education', ['l3', 'hz']), stage('s1', 1, 'Awareness', ['l1', 'l2']), stage('s3', 3, 'Assessment', ['l4']), stage('sh', 4, 'Hidden', ['lh'], { hidden: true })] });
  const settings = new InMemoryProgrammeSettings();
  settings.seed('t1', { unlockInOrder: o.unlockInOrder ?? true, modulesOn: o.modulesOn ?? [], modelsCovered: [] });
  const lessons = new InMemoryLessonReader();
  lessons.seed('t1', [{ lessonId: 'l1', stageId: 's1', tipCount: 3 }, { lessonId: 'l2', stageId: 's1', tipCount: 2 }, { lessonId: 'l3', stageId: 's2', tipCount: 2 }, { lessonId: 'hz', stageId: 's2', tipCount: 4 }, { lessonId: 'l4', stageId: 's3', tipCount: 1 }, { lessonId: 'lh', stageId: 'sh', tipCount: 2 }]);
  const tips = new InMemoryTipStateRepository();
  for (const r of o.tips ?? []) await tips.upsert('t1', r as never);
  const stageStates = new InMemoryStageStateRepository();
  for (const r of o.stageRows ?? []) await stageStates.upsert('t1', r as never);
  let n = 0;
  const unlock = new StageUnlockPolicy({ source, settings, states: stageStates, runner: { async run(check) { try { const value = await check(); return value === undefined || value === null ? { allowed: false } : { allowed: true, value }; } catch { return { allowed: false }; } } }, audit: { recordRefusal: async () => undefined } });
  const service = new StageProgressService({ source, settings, lessons, tips, stageStates, unlock, transitions: new StatusTransitionPolicy(), picker: new NextStepPicker(), now: () => Date.parse(AT), newId: () => `id-${(n += 1)}`, kindOfPart: (p) => (p === 'hz' ? 'hazard_scenarios' : undefined) });
  return { service, source, settings, lessons, tips, stageStates, unlock };
};
const read = async (w: Awaited<ReturnType<typeof build>>, steps: never[] = []) => w.service.statesFor({ tenantId: 't1', customerId: 'c1', steps });
const states = (out: { stages: ReadonlyArray<{ state: string }> }) => out.stages.map((s) => s.state);
const ALL_DONE = [...seenAll('l1', 3), ...seenAll('l2', 2), ...seenAll('l3', 2), ...seenAll('l4', 1)];

describe('TC-CUS03-002-J01 and TC-CUS03-002-J06: a customer with no progress has only the first stage open', () => {
  it('J01 Awareness is open and Education and Assessment are locked; the hidden stage is left out', async () => {
    const out = await read(await build());
    expect(out.stages.map((s) => [s.name, s.state])).toEqual([['Awareness', 'open'], ['Education', 'locked'], ['Assessment', 'locked']]);
  });

  it('J06 the next step is the first lesson of the first stage, at its first tip, and the answer passes the contract guard', async () => {
    const out = await read(await build());
    expect(out.next).toEqual({ stageId: 's1', lessonId: 'l1', tipIndex: 0 });
    expect(isStageStates(out)).toBe(true);
    expect([out.percent, out.stagesStarted, out.stagesTotal]).toEqual([0, 0, 3]);
  });
});

describe('TC-CUS03-002-J02 a locked stage does not open', () => {
  it('J02 assertUnlocked refuses a locked stage with the 403 refusal and lets the open stage through', async () => {
    const w = await build();
    await expect(w.service.assertUnlocked('t1', 'c1', 's1')).resolves.toBeUndefined();
    await expect(w.service.assertUnlocked('t1', 'c1', 's2')).rejects.toBeInstanceOf(StageLockedException);
  });

  it('J02 a lookup that fails refuses too, and the stage is not opened by default', async () => {
    const w = await build();
    w.settings.failNext(new Error('settings store down'));
    await expect(w.service.assertUnlocked('t1', 'c1', 's1')).rejects.toBeInstanceOf(PolicyLookupException);
  });
});

describe('TC-CUS03-002-J03 the tenant turned the unlock order off', () => {
  it('J03 no stage is locked: the stages are open (or done)', async () => {
    const w = await build({ unlockInOrder: false, tips: seenAll('l1', 3).concat(seenAll('l2', 2)) });
    expect(states(await read(w))).toEqual(['done', 'open', 'open']);
    await expect(w.service.assertUnlocked('t1', 'c1', 's3')).resolves.toBeUndefined();
  });
});

describe('TC-CUS03-002-J04 the next step names where to continue', () => {
  it('J04 with some progress the next step is the first tip not seen of the first lesson with one left', async () => {
    const out = await read(await build({ tips: [tip('l1', 0, 'seen'), tip('l1', 1, 'seen')] }));
    expect(out.next).toEqual({ stageId: 's1', lessonId: 'l1', tipIndex: 2 });
    expect([out.stagesStarted, out.lessonsDone, out.lessonsTotal]).toEqual([1, 0, 4]);
  });

  it('J04 when the first lesson is finished the next step is the next lesson, and the stage view counts the lessons', async () => {
    const out = await read(await build({ tips: seenAll('l1', 3) }));
    expect(out.next).toEqual({ stageId: 's1', lessonId: 'l2', tipIndex: 0 });
    expect(out.stages[0]).toMatchObject({ stageId: 's1', state: 'open', lessonsDone: 1, lessonsTotal: 2 });
  });
});

describe('TC-CUS03-002-J05 a stage with a skipped tip is not done', () => {
  it('J05 every tip seen except one skipped: the stage stays open, the next stage stays locked and the skipped tip is offered again', async () => {
    const out = await read(await build({ tips: [...seenAll('l1', 3), tip('l2', 0, 'seen'), tip('l2', 1, 'skipped')] }));
    expect(states(out)).toEqual(['open', 'locked', 'locked']);
    expect(out.next).toEqual({ stageId: 's1', lessonId: 'l2', tipIndex: 1 });
    expect(out.stages[0]).toMatchObject({ lessonsDone: 1, lessonsTotal: 2 });
  });

  it('J05 the stage turns done once the skipped tip is seen', async () => {
    const w = await build({ tips: [...seenAll('l1', 3), tip('l2', 0, 'seen'), tip('l2', 1, 'skipped')] });
    await w.tips.upsert('t1', tip('l2', 1, 'seen'));
    expect(states(await read(w))).toEqual(['done', 'open', 'locked']);
  });
});

describe('TC-CUS03-002-J07 and TC-CUS03-002-J08: every stage done', () => {
  it('J07 every stage is done, the percent is 100 and there is no next step in the stages (the certificate follows)', async () => {
    const out = await read(await build({ tips: ALL_DONE }));
    expect(states(out)).toEqual(['done', 'done', 'done']);
    expect([out.percent, out.next, out.stagesStarted]).toEqual([100, null, 3]);
  });

  it('J08 with every stage done the next step is none, so the certificate is the next step; a done stage stays open for review and nothing is locked', async () => {
    const w = await build({ tips: ALL_DONE });
    for (const id of ['s1', 's2', 's3']) await expect(w.service.assertUnlocked('t1', 'c1', id)).resolves.toBeUndefined();
    expect((await read(w)).next).toBeNull();
  });
});

describe('TC-CUS03-002-J09 a finished stage opened for review does not change', () => {
  it('J09 refresh of a lesson of a done stage changes nothing: the state stays done, no row is written, the finish time is kept', async () => {
    const w = await build({ tips: ALL_DONE, stageRows: [{ id: 'r1', tenant_id: 't1', customer_id: 'c1', stage_id: 's1', state: 'done', done_at: '2026-12-20T10:00:00.000Z', updated_at: '2026-12-20T10:00:00.000Z' }] });
    expect(await w.service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l1' })).toEqual({ stageId: 's1', state: 'done' });
    const row = await w.stageStates.find('t1', 'c1', 's1');
    expect([row?.done_at, row?.updated_at]).toEqual(['2026-12-20T10:00:00.000Z', '2026-12-20T10:00:00.000Z']);
  });

  it('J09 a stage stored as done stays done even if the tenant later adds a tip to a lesson', async () => {
    const w = await build({ tips: seenAll('l1', 3).concat(seenAll('l2', 1)), stageRows: [{ id: 'r1', tenant_id: 't1', customer_id: 'c1', stage_id: 's1', state: 'done', done_at: AT, updated_at: AT }] });
    expect(states(await read(w))[0]).toBe('done');
  });
});

describe('TC-CUS03-002-J10 the same progress is shown on another device', () => {
  it('J10 the answer comes from what the server holds: a second device (a different progress hint) gets the same states and next step', async () => {
    const w = await build({ tips: [...seenAll('l1', 3), tip('l2', 0, 'seen')] });
    const first = await read(w);
    const other = await w.service.statesFor({ tenantId: 't1', customerId: 'c1', steps: [{ lessonId: 'l9', state: 'done', tipIndex: 7 }] });
    expect(other.stages).toEqual(first.stages);
    expect(other.next).toEqual(first.next);
  });

  it('J10 another customer sees none of this progress', async () => {
    const w = await build({ tips: seenAll('l1', 3) });
    const other = await w.service.statesFor({ tenantId: 't1', customerId: 'c2', steps: [] });
    expect(other.stages[0]).toMatchObject({ lessonsDone: 0 });
    expect(other.next?.lessonId).toBe('l1');
  });
});

describe('TC-CUS03-002-J11 the stage is recalculated on the server when a tip is saved', () => {
  it('J11 refresh moves a stage to done when the last tip is seen and writes the row once, with the finish time of the server clock', async () => {
    const w = await build({ tips: seenAll('l1', 3).concat(seenAll('l2', 1)) });
    expect(await w.service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l2' })).toEqual({ stageId: 's1', state: 'open' });
    await w.tips.upsert('t1', tip('l2', 1, 'seen'));
    expect(await w.service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l2' })).toEqual({ stageId: 's1', state: 'done' });
    const row = await w.stageStates.find('t1', 'c1', 's1');
    expect([row?.state, row?.done_at]).toEqual(['done', AT]);
    expect(w.stageStates.rows).toHaveLength(1);
  });

  it('J11 a skipped tip never counts: the stage stays open and a content field sent with the call changes nothing', async () => {
    const w = await build({ tips: [...seenAll('l1', 3), tip('l2', 0, 'seen'), tip('l2', 1, 'skipped')] });
    const out = await w.service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l2', state: 'done', percent: 100 } as never);
    expect(out.state).toBe('open');
    expect(isStageRefresh(out)).toBe(true);
  });

  it('J11 refresh never moves a stage back (a stored open stage whose predecessor is no longer done stays open) and an unknown lesson is refused', async () => {
    const w = await build({ stageRows: [{ id: 'r2', tenant_id: 't1', customer_id: 'c1', stage_id: 's2', state: 'open', done_at: null, updated_at: AT }], tips: [tip('l3', 0, 'seen')] });
    expect((await w.service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l3' })).state).toBe('open');
    await expect(w.service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'nothing' })).rejects.toThrow(/lesson/);
  });

  it('J11 a customer who saves a tip in the first stage gets an open row for it, and a locked stage gets no row', async () => {
    const w = await build({ tips: [tip('l1', 0, 'seen')] });
    expect((await w.service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l1' })).state).toBe('open');
    expect(w.stageStates.rows.map((r) => [r.stage_id, r.state])).toEqual([['s1', 'open']]);
    expect((await w.service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l3' })).state).toBe('locked');
    expect(w.stageStates.rows).toHaveLength(1);
  });

  it('J11 a stage that goes from locked straight to done passes through open (every step is checked by the status policy)', async () => {
    const w = await build({ unlockInOrder: false, tips: seenAll('l4', 1) });
    expect(await w.service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l4' })).toEqual({ stageId: 's3', state: 'done' });
  });

  it('J11 rollback: when the stage write fails after the tip write, the caller transaction undoes the tip write (one transaction)', async () => {
    const w = await build();
    const transaction = async <T>(work: () => Promise<T>): Promise<T> => {
      const before = w.tips.rows.map((r) => r);
      try { return await work(); } catch (e) { w.tips.rows.splice(0, w.tips.rows.length, ...before); throw e; }
    };
    const failing = { ...w.stageStates, find: w.stageStates.find.bind(w.stageStates), listByCustomer: w.stageStates.listByCustomer.bind(w.stageStates), upsert: async () => { throw new Error("stage write failed"); } } as never;
    const service = new StageProgressService({ source: w.source, settings: w.settings, lessons: w.lessons, tips: w.tips, stageStates: failing as never, unlock: w.unlock, transitions: new StatusTransitionPolicy(), picker: new NextStepPicker(), now: () => Date.parse(AT), newId: () => 'x' });
    await expect(transaction(async () => { await w.tips.upsert('t1', tip('l1', 0, 'seen')); await service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l1' }); })).rejects.toThrow(/stage write failed/);
    expect(w.tips.rows).toHaveLength(0);
  });
});

describe('TC-CUS03-002-J12 a later-phase module that is not switched on does not hold the stage open', () => {
  it('J12 with the module off its lesson is not counted: Education is done when its own lesson is seen', async () => {
    const w = await build({ tips: [...ALL_DONE.filter((t) => (t as { lesson_id: string }).lesson_id !== 'l3'), ...seenAll('l3', 2)] });
    const out = await read(w);
    expect(out.stages[1]).toMatchObject({ state: 'done', lessonsDone: 1, lessonsTotal: 1 });
  });

  it('J12 with the module on its lesson is counted and holds the stage open until its tips are seen', async () => {
    const w = await build({ modulesOn: ['hazard_scenarios'], tips: ALL_DONE });
    expect((await read(w)).stages[1]).toMatchObject({ state: 'open', lessonsDone: 1, lessonsTotal: 2 });
    for (const t of seenAll('hz', 4)) await w.tips.upsert('t1', t);
    expect((await read(w)).stages[1]?.state).toBe('done');
  });
});

describe('TC-CUS03-002-S02 the stage state carries no personal field', () => {
  it('S02 the answer holds the contract fields only: ids, tenant stage names, states and counts, never a customer, a tenant, a number or a progress row', async () => {
    const out = await read(await build({ tips: [tip('l1', 0, 'seen')] }));
    expect(Object.keys(out).sort()).toEqual(['lessonsDone', 'lessonsTotal', 'next', 'percent', 'stages', 'stagesStarted', 'stagesTotal']);
    for (const s of out.stages) expect(Object.keys(s).sort()).toEqual(['lessonsDone', 'lessonsTotal', 'name', 'stageId', 'state']);
    expect(JSON.stringify(out)).not.toMatch(/"c1"|"t1"|customer|tenant|mobile|98\d{8}/i);
  });

  it('S02 a refresh answers the stage id and state only', async () => {
    const out = await (await build({ tips: [tip('l1', 0, 'seen')] })).service.refresh({ tenantId: 't1', customerId: 'c1', lessonId: 'l1' });
    expect(Object.keys(out).sort()).toEqual(['stageId', 'state']);
  });

  it('S02 a failing lookup refuses the whole read: no half answer with a stage open', async () => {
    const w = await build();
    w.source.failNext(new Error('content store down for t1'));
    await expect(read(w)).rejects.toBeInstanceOf(PolicyLookupException);
    w.settings.answerNext({ unlockInOrder: 'yes' } as never);
    await expect(read(w)).rejects.toBeInstanceOf(PolicyLookupException);
  });

  it('S02 a customer or tenant that is missing is refused at once', async () => {
    const w = await build();
    await expect(w.service.statesFor({ tenantId: '', customerId: 'c1', steps: [] })).rejects.toThrow(/tenant/);
    await expect(w.service.statesFor({ tenantId: 't1', customerId: ' ', steps: [] })).rejects.toThrow(/customer/);
    await expect(w.service.refresh({ tenantId: 't1', customerId: '', lessonId: 'l1' })).rejects.toThrow(/customer/);
  });
});

describe('StageProgressService.tipCountsOf (used by the stage completion of US-CUS03-006)', () => {
  const ask = (w: Awaited<ReturnType<typeof build>>, stageId: string, customerId = 'c1') => w.service.tipCountsOf({ tenantId: 't1', customerId, stageId });

  it('gives the place of the stage in the tenant order, the tips seen and the tips in it', async () => {
    const w = await build({ tips: [...seenAll('l1', 3), ...seenAll('l2', 2)] });
    expect(await ask(w, 's1')).toEqual({ order: 1, tipsSeen: 5, tipsTotal: 5 });
    expect(await ask(w, 's2')).toEqual({ order: 2, tipsSeen: 0, tipsTotal: 2 });
  });

  it('does not count a skipped tip as seen', async () => {
    const w = await build({ tips: [...seenAll('l1', 3), tip('l2', 0, 'seen'), tip('l2', 1, 'skipped')] });
    expect(await ask(w, 's1')).toEqual({ order: 1, tipsSeen: 4, tipsTotal: 5 });
  });

  it('does not count a later-phase module that is switched off, and counts it once it is on', async () => {
    expect((await ask(await build(), 's2'))?.tipsTotal).toBe(2);
    expect((await ask(await build({ modulesOn: ['hazard_scenarios'] }), 's2'))?.tipsTotal).toBe(6);
  });

  it('counts the tips of the customer asked for only', async () => {
    const w = await build({ tips: [...seenAll('l1', 3), tip('l2', 0, 'seen', { customer_id: 'c2' })] });
    expect((await ask(w, 's1', 'c2'))?.tipsSeen).toBe(1);
    expect((await ask(w, 's1', 'c1'))?.tipsSeen).toBe(3);
  });

  it('gives nothing for an unknown stage and for a hidden stage, and refuses a missing tenant, customer or stage', async () => {
    const w = await build();
    expect(await ask(w, 'zz')).toBeUndefined();
    expect(await ask(w, 'sh')).toBeUndefined();
    await expect(w.service.tipCountsOf({ tenantId: '', customerId: 'c1', stageId: 's1' })).rejects.toThrow(/tenant/);
    await expect(w.service.tipCountsOf({ tenantId: 't1', customerId: ' ', stageId: 's1' })).rejects.toThrow(/customer/);
    await expect(w.service.tipCountsOf({ tenantId: 't1', customerId: 'c1', stageId: '' })).rejects.toThrow(/stage/);
  });

  it('a failing lookup refuses and is not turned into a count', async () => {
    const w = await build();
    w.source.failNext(new Error('content store down'));
    await expect(ask(w, 's1')).rejects.toBeInstanceOf(PolicyLookupException);
  });
});
