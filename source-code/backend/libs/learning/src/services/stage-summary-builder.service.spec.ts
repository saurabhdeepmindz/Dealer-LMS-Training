/**
 * @file    stage-summary-builder.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-006
 * @subtask ST-CUS03-006-BE-05
 * @tc      TC-CUS03-006-S05
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: StageSummaryBuilder builds the summary of a finished stage: the tips seen out of the tips in it, the three stage states, the next step (the next stage, the quiz, or the quiz result) and, for the Assessment stage, the quiz result instead of the summary; the customer's first name is in the answer only when it is asked for and is masked in the log line (TC-CUS03-006-S05).
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { LogMasker } from '@libs/common';
import { InMemoryAssessmentResult } from '../ports/assessment-result.fakes.js';
import { StageSummaryBuilder } from './stage-summary-builder.service.js';

const st = (stageId: string, name: string, state: 'locked' | 'open' | 'done') => ({ stageId, name, state });
const stages = (a: 'locked' | 'open' | 'done', b: 'locked' | 'open' | 'done', c: 'locked' | 'open' | 'done') => [st('s1', 'Awareness', a), st('s2', 'Education', b), st('s3', 'Assessment', c)];
const base = { tenantId: 't1', customerId: 'c1', tipsSeen: 5, tipsTotal: 5 };

let results: InMemoryAssessmentResult;
let builder: StageSummaryBuilder;
beforeEach(() => {
  results = new InMemoryAssessmentResult();
  builder = new StageSummaryBuilder({ results, masker: new LogMasker() });
});

describe('StageSummaryBuilder.build', () => {
  it('after Awareness: the counts, the three stage states and the next stage named for the button', async () => {
    const s = await builder.build({ ...base, stageId: 's1', stages: stages('done', 'open', 'locked') });
    expect(s).toEqual({ stageId: 's1', order: 1, tipsSeen: 5, tipsTotal: 5, stages: stages('done', 'open', 'locked'), next: { kind: 'stage', stageId: 's2', label: 'Start: Education' } });
  });

  it('keeps the stage states as they are: with the unlock order off the next stage is still named', async () => {
    const s = await builder.build({ ...base, stageId: 's1', stages: stages('done', 'open', 'open') });
    expect(s.stages.map((x) => x.state)).toEqual(['done', 'open', 'open']);
    expect(s.next).toEqual({ kind: 'stage', stageId: 's2', label: 'Start: Education' });
  });

  it('after Education: Awareness and Education are done, Assessment is open and the next step leads to the quiz', async () => {
    const s = await builder.build({ ...base, stageId: 's2', tipsSeen: 6, tipsTotal: 6, stages: stages('done', 'done', 'open') });
    expect([s.order, s.stages.map((x) => x.state)]).toEqual([2, ['done', 'done', 'open']]);
    expect(s.next).toEqual({ kind: 'assessment', stageId: 's3', label: 'Start the quiz' });
  });

  it('for the Assessment stage gives the quiz result instead of the summary: the score, the pass mark and the three stages done', async () => {
    results.seed('t1', 'c1', { score: 9, passMark: 7, passed: true, attempts: 1 });
    const s = await builder.build({ ...base, stageId: 's3', stages: stages('done', 'done', 'done') });
    expect(s.result).toEqual({ score: 9, passMark: 7, passed: true });
    expect(s.next).toEqual({ kind: 'result', stageId: 's3', label: 'See your quiz result' });
    expect(s.stages.map((x) => x.state)).toEqual(['done', 'done', 'done']);
    expect(s.retake).toBe(false);
  });

  it('when the quiz is not passed the Assessment stage is not shown as done and a retake stays open', async () => {
    results.seed('t1', 'c1', { score: 4, passMark: 7, passed: false, attempts: 2 });
    const s = await builder.build({ ...base, stageId: 's3', stages: stages('done', 'done', 'done') });
    expect(s.stages.map((x) => x.state)).toEqual(['done', 'done', 'open']);
    expect(s.result).toEqual({ score: 4, passMark: 7, passed: false });
    expect(s.retake).toBe(true);
  });

  it('when the quiz was not taken the Assessment stage is not done and the next step is the quiz', async () => {
    const s = await builder.build({ ...base, stageId: 's3', stages: stages('done', 'done', 'done') });
    expect([s.stages[2]?.state, s.result, s.next.kind, s.retake]).toEqual(['open', undefined, 'assessment', false]);
  });

  it('asks for the result of the customer of the session only', async () => {
    results.seed('t1', 'c2', { score: 9, passMark: 7, passed: true, attempts: 1 });
    expect((await builder.build({ ...base, stageId: 's3', stages: stages('done', 'done', 'done') })).result).toBeUndefined();
  });

  it('refuses a result that is not as the contract says and passes a failure of the result source on', async () => {
    results.answerNext({ found: { score: 'x' } as never });
    await expect(builder.build({ ...base, stageId: 's3', stages: stages('done', 'done', 'done') })).rejects.toThrow(/contract/);
    results.failNext(new Error('result store down'));
    await expect(builder.build({ ...base, stageId: 's3', stages: stages('done', 'done', 'done') })).rejects.toThrow('result store down');
  });

  it('refuses a stage that is not in the list, an empty list, counts that do not add up and a missing tenant or customer', async () => {
    await expect(builder.build({ ...base, stageId: 'zz', stages: stages('done', 'open', 'locked') })).rejects.toThrow(/stage/);
    await expect(builder.build({ ...base, stageId: 's1', stages: [] })).rejects.toThrow(/stage/);
    await expect(builder.build({ ...base, stageId: 's1', tipsSeen: 6, tipsTotal: 5, stages: stages('done', 'open', 'locked') })).rejects.toThrow(/tips/);
    await expect(builder.build({ ...base, stageId: 's1', tenantId: ' ', stages: stages('done', 'open', 'locked') })).rejects.toThrow(/tenant/);
    await expect(builder.build({ ...base, stageId: 's1', customerId: '', stages: stages('done', 'open', 'locked') })).rejects.toThrow(/customer/);
  });
});

describe('TC-CUS03-006-S05: the customer name', () => {
  it('S05 the answer has no name unless the first name is asked for, and then only the assistant field holds it', async () => {
    const plain = await builder.build({ ...base, stageId: 's1', stages: stages('done', 'open', 'locked') });
    expect(JSON.stringify(plain)).not.toMatch(/Asha|assistant|firstName/);
    const named = await builder.build({ ...base, stageId: 's1', stages: stages('done', 'open', 'locked'), firstName: 'Asha' });
    expect(named.assistant).toEqual({ firstName: 'Asha' });
    expect(JSON.stringify({ ...named, assistant: undefined })).not.toContain('Asha');
  });

  it('S05 the log line of a summary never holds the name or the customer id and is made through the log masker', async () => {
    const named = await builder.build({ ...base, stageId: 's1', stages: stages('done', 'open', 'locked'), firstName: 'Asha' });
    const line = JSON.stringify(builder.toLog(named));
    expect(line).not.toContain('Asha');
    expect(line).not.toContain('c1');
    expect(builder.toLog(named)).toMatchObject({ event: 'stage_summary_built', stageId: 's1', tipsSeen: 5, tipsTotal: 5, nextKind: 'stage' });
  });

  it('S05 a name that is not plain text of a few characters is refused', async () => {
    for (const firstName of ['', '  ', 'A'.repeat(41), 'Asha<script>', 'Asha\nRavi']) await expect(builder.build({ ...base, stageId: 's1', stages: stages('done', 'open', 'locked'), firstName })).rejects.toThrow(/name/);
  });
});
