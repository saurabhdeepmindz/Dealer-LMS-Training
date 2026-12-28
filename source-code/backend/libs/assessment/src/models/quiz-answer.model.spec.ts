/**
 * @file    quiz-answer.model.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-05
 * @tc      TC-CUS06-007-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: QuizAnswer is the record of the table quiz_answer: one row for each question of an attempt, with the question version, the number on the screen and the option chosen (1 to 3 or none); it never holds the right option, refuses a bad value naming the field, and every read of it goes through the tenant filter (TC-CUS06-007-S02).
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { QUIZ_ANSWER_COLUMNS, QuizAnswer } from './quiz-answer.model.js';

const row = (over: Record<string, unknown> = {}) =>
  ({ id: 'w1', tenant_id: 't1', attempt_id: 'a1', question_id: 'q1', question_version: 2, number: 1, option_chosen: null, skipped: false, answered_at: null, ...over }) as never;

describe('QuizAnswer', () => {
  it('keeps the columns of the table and nothing else', () => {
    expect(Object.keys(QuizAnswer.from(row())).filter((k) => k !== 'unit_id').sort()).toEqual([...QUIZ_ANSWER_COLUMNS].sort());
    expect(QuizAnswer.tableName).toBe('quiz_answer');
  });

  it('refuses a column that is not part of the table, above all the right option', () => {
    for (const extra of [{ correct_option: 2 }, { is_correct: true }, { answer_key: 1 }]) expect(() => QuizAnswer.from(row(extra))).toThrow(/not part of a quiz answer record/);
  });

  it('refuses a missing or bad value, naming the field', () => {
    for (const f of ['id', 'tenant_id', 'attempt_id', 'question_id']) expect(() => QuizAnswer.from(row({ [f]: '' })), f).toThrow(new RegExp(f));
    for (const [f, v] of [['question_version', 0], ['number', 0], ['option_chosen', 4], ['option_chosen', 0], ['skipped', 'no'], ['answered_at', 'soon']] as const) {
      expect(() => QuizAnswer.from(row({ [f]: v })), `${f}=${String(v)}`).toThrow(new RegExp(f));
    }
  });

  it('a chosen option is 1, 2 or 3; none is null; a skipped question has no option', () => {
    for (const o of [1, 2, 3]) expect(QuizAnswer.from(row({ option_chosen: o, answered_at: '2027-01-05T10:01:00.000Z' })).option_chosen).toBe(o);
    expect(QuizAnswer.from(row({ skipped: true, answered_at: '2027-01-05T10:01:00.000Z' })).skipped).toBe(true);
    expect(() => QuizAnswer.from(row({ skipped: true, option_chosen: 2 }))).toThrow(/skipped/);
  });

  it('isAnswered is true only when an option is chosen', () => {
    expect(QuizAnswer.from(row()).isAnswered()).toBe(false);
    expect(QuizAnswer.from(row({ option_chosen: 2, answered_at: '2027-01-05T10:01:00.000Z' })).isAnswered()).toBe(true);
  });

  it('TC-CUS06-007-S02 is read inside one tenant: forTenant adds the tenant condition', () => {
    const where: unknown[][] = [];
    const q = { where: (...a: unknown[]) => { where.push(a); return q; } };
    new TenantContext().run({ tenantId: 't1' } as never, () => QuizAnswer.forTenant(q));
    expect(where).toContainEqual(['tenant_id', 't1']);
  });
});
