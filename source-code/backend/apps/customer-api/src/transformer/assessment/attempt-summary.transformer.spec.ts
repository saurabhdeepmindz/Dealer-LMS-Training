/**
 * @file    attempt-summary.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS06-001
 * @subtask ST-CUS06-001-BE-02
 * @tc      TC-CUS06-001-S02 (counts, pass mark and attempt status only; no question or answer key)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AttemptSummaryTransformer sends back only the named fields of the quiz introduction (status, counts, pass mark, tries, attempt id), so no question, picture address, answer key or other field can leave by accident.
 */
import { describe, expect, it } from 'vitest';
import { AttemptSummaryTransformer } from './attempt-summary.transformer.js';

const summary = { status: 'IN_PROGRESS' as const, questionCount: 10, passMarkPct: 70, optionsPerQuestion: 3 as const, answered: 4, skipped: 1, attemptId: 'a1', triesLimit: 3, triesLeft: 2, unlimited: false, waitLeftSeconds: 0, canStart: true };

describe('AttemptSummaryTransformer.toView', () => {
  it('sends the named fields of the introduction', () => {
    expect(new AttemptSummaryTransformer().toView(summary)).toEqual({ data: { ...summary } });
  });

  it('S02: never lets a question, a key, a tenant or a customer field come out', () => {
    const dirty = { ...summary, questions: [{ text: 'Q' }], rightOption: 2, answerKey: [1], tenant_id: 't9', customerId: 'c9', correct_count: 3 } as never;
    const out = JSON.stringify(new AttemptSummaryTransformer().toView(dirty));
    expect(out).not.toMatch(/questions|rightOption|answerKey|t9|c9|correct_count/);
  });

  it('keeps a null attempt id and a null limit as they are', () => {
    const out = new AttemptSummaryTransformer().toView({ ...summary, status: 'NOT_STARTED', attemptId: null, triesLimit: null, triesLeft: null, unlimited: true, answered: 0, skipped: 0 });
    expect(out.data).toMatchObject({ attemptId: null, triesLimit: null, triesLeft: null, unlimited: true });
  });

  it('refuses a summary that is not shaped as expected', () => {
    const t = new AttemptSummaryTransformer();
    for (const bad of [null, undefined, 'x', {}, { ...summary, status: 'DONE' }, { ...summary, questionCount: -1 }, { ...summary, canStart: 'yes' }, { ...summary, passMarkPct: 'high' }]) {
      expect(() => t.toView(bad as never), JSON.stringify(bad)).toThrow(/AttemptSummaryTransformer/);
    }
  });
});
