/**
 * @file    not-earned-builder.service.spec.ts
 * @module  Certificates
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-04
 * @tc      TC-CUS07-002-J04, J05, J06, P04, P05, P06, S05
 * @ac      AC-US-CUS07-002-04, AC-US-CUS07-002-05, AC-US-CUS07-002-06, AC-US-CUS07-002-14
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: for a customer without a certificate the builder lists the three stages (Awareness, Education, Assessment) each with its real stored state and what is still
 * missing; values the caller adds (progress, result) are ignored; only the stored stage completion and the stored quiz status are read.
 */
import { describe, expect, it } from 'vitest';
import { NotEarnedBuilder } from './not-earned-builder.service.js';
import { InMemoryAttemptSummary, InMemoryStageCompletionReader } from '../ports/issue-sources.fakes.js';

const make = (open: string[], result?: string) => {
  const stages = new InMemoryStageCompletionReader();
  const summary = new InMemoryAttemptSummary();
  stages.seed('t1', 'c1', open);
  if (result) summary.seed('t1', 'c1', { attemptId: 'a1', result });
  return new NotEarnedBuilder(stages, summary);
};

describe('NotEarnedBuilder.build', () => {
  it('lists the three stages with their real state and what is missing (TC-CUS07-002-J05, TC-CUS07-002-J06)', async () => {
    const out = await make(['education', 'assessment']).build({ tenantId: 't1', customerId: 'c1' });
    expect(out.state).toBe('not_earned');
    expect(out.steps).toEqual([
      { name: 'Awareness', state: 'done' },
      { name: 'Education', state: 'open' },
      { name: 'Assessment', state: 'open' },
    ]);
    expect(out.missing).toEqual(['Education', 'Assessment']);
  });

  it('shows the assessment open when all stages are done but the quiz was not passed (TC-CUS07-002-J04)', async () => {
    const out = await make([], 'FAILED').build({ tenantId: 't1', customerId: 'c1' });
    expect(out.steps.map((s) => s.state)).toEqual(['done', 'done', 'open']);
    expect(out.missing).toEqual(['Assessment']);
  });

  it('shows the assessment done when the quiz was passed (TC-CUS07-002-P04)', async () => {
    const out = await make(['awareness'], 'PASSED').build({ tenantId: 't1', customerId: 'c1' });
    expect(out.steps.map((s) => s.state)).toEqual(['open', 'done', 'done']);
  });

  it('treats a customer with no quiz at all as all open for the assessment (TC-CUS07-002-P05)', async () => {
    const out = await make([]).build({ tenantId: 't1', customerId: 'c1' });
    expect(out.steps[2]).toEqual({ name: 'Assessment', state: 'open' });
  });

  it('refuses a call with no tenant or no customer, and gives the same shape every time (TC-CUS07-002-P06)', async () => {
    const b = make([]);
    await expect(b.build({ tenantId: '', customerId: 'c1' })).rejects.toThrow();
    await expect(b.build({ tenantId: 't1', customerId: '' })).rejects.toThrow();
    expect(Object.keys(await b.build({ tenantId: 't1', customerId: 'c1' })).sort()).toEqual(['missing', 'state', 'steps']);
  });

  it('ignores any progress or result value that comes with the call (TC-CUS07-002-S05)', async () => {
    const b = make(['awareness', 'education', 'assessment']);
    const out = await b.build({ tenantId: 't1', customerId: 'c1', progress: 100, result: 'PASSED', openStages: [] } as never);
    expect(out.missing).toEqual(['Awareness', 'Education', 'Assessment']);
  });
});
