/**
 * @file    quiz-attempt.model.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-04
 * @tc      TC-CUS06-007-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: QuizAttempt is the record of the table quiz_attempt: it keeps the columns of the table and nothing else (no answer key, no mobile number), refuses a bad value naming the field, and every read of it goes through the tenant filter (TC-CUS06-007-S02).
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { QUIZ_ATTEMPT_COLUMNS, QuizAttempt } from './quiz-attempt.model.js';

const row = (over: Record<string, unknown> = {}) =>
  ({ id: 'a1', tenant_id: 't1', customer_id: 'u1', status: 'in_progress', question_count: 10, pass_mark_pct: 70, language: 'en', started_at: '2027-01-05T10:00:00.000Z', submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null, ...over }) as never;

describe('QuizAttempt', () => {
  it('keeps the columns of the table and nothing else', () => {
    const a = QuizAttempt.from(row());
    expect(Object.keys(a).filter((k) => k !== 'unit_id').sort()).toEqual([...QUIZ_ATTEMPT_COLUMNS].sort());
    expect(QuizAttempt.tableName).toBe('quiz_attempt');
  });

  it('refuses a column that is not part of the table (an answer key, a mobile number, a score sent by the device)', () => {
    for (const extra of [{ correct_option: 2 }, { mobile: '9876543210' }, { device_score: 10 }]) expect(() => QuizAttempt.from(row(extra))).toThrow(/not part of a quiz attempt record/);
  });

  it('refuses a missing or bad value, naming the field', () => {
    for (const f of ['id', 'tenant_id', 'customer_id', 'language']) expect(() => QuizAttempt.from(row({ [f]: '' })), f).toThrow(new RegExp(f));
    expect(() => QuizAttempt.from(row({ status: 'finished' }))).toThrow(/status/);
    expect(() => QuizAttempt.from(row({ question_count: 0 }))).toThrow(/question_count/);
    expect(() => QuizAttempt.from(row({ pass_mark_pct: 101 }))).toThrow(/pass_mark_pct/);
    expect(() => QuizAttempt.from(row({ started_at: 'yesterday' }))).toThrow(/started_at/);
    expect(() => QuizAttempt.from(row({ correct_count: -1 }))).toThrow(/correct_count/);
    expect(() => QuizAttempt.from(row({ passed: 'yes' }))).toThrow(/passed/);
    expect(() => QuizAttempt.from(null as never)).toThrow(/missing/);
  });

  it('keeps the result columns empty until the attempt is scored and refuses a result on an attempt that has none', () => {
    expect(QuizAttempt.from(row()).passed).toBeNull();
    const scored = QuizAttempt.from(row({ status: 'passed', submitted_at: '2027-01-05T10:20:00.000Z', correct_count: 8, wrong_count: 1, skipped_count: 1, passed: true }));
    expect([scored.correct_count, scored.wrong_count, scored.skipped_count, scored.passed]).toEqual([8, 1, 1, true]);
    expect(() => QuizAttempt.from(row({ status: 'in_progress', passed: true }))).toThrow(/result/);
    expect(() => QuizAttempt.from(row({ status: 'passed', correct_count: 8, wrong_count: 1, skipped_count: 1, passed: true }))).toThrow(/submitted_at/);
  });

  it('isInProgress and isScored tell the state', () => {
    expect(QuizAttempt.from(row()).isInProgress()).toBe(true);
    const done = QuizAttempt.from(row({ status: 'not_passed', submitted_at: '2027-01-05T10:20:00.000Z', correct_count: 3, wrong_count: 7, skipped_count: 0, passed: false }));
    expect([done.isInProgress(), done.isScored()]).toEqual([false, true]);
  });

  it('TC-CUS06-007-S02 is read inside one tenant: forTenant adds the tenant condition', () => {
    const where: unknown[][] = [];
    const q = { where: (...a: unknown[]) => { where.push(a); return q; } };
    new TenantContext().run({ tenantId: 't1' } as never, () => QuizAttempt.forTenant(q));
    expect(where).toContainEqual(['tenant_id', 't1']);
  });
});
