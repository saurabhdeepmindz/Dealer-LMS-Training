/**
 * @file    quiz-attempt-lesson.model.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: QuizAttemptLesson is the record of the table quiz_attempt_lesson: a lesson to look at again with the number of wrong or skipped questions of that lesson; it holds ids and a count only, never a right answer, and every read of it goes through the tenant filter.
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { QUIZ_ATTEMPT_LESSON_COLUMNS, QuizAttemptLesson } from './quiz-attempt-lesson.model.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'l1', tenant_id: 't1', attempt_id: 'a1', lesson_id: 'ls1', question_count: 2, ...over }) as never;

describe('QuizAttemptLesson', () => {
  it('keeps the columns of the table and nothing else', () => {
    expect(Object.keys(QuizAttemptLesson.from(row())).filter((k) => k !== 'unit_id').sort()).toEqual([...QUIZ_ATTEMPT_LESSON_COLUMNS].sort());
    expect(QuizAttemptLesson.tableName).toBe('quiz_attempt_lesson');
  });

  it('refuses a column that is not part of the table (a right answer, a title)', () => {
    for (const extra of [{ correct_option: 1 }, { title: 'Braking' }]) expect(() => QuizAttemptLesson.from(row(extra))).toThrow(/not part of a quiz attempt lesson record/);
  });

  it('refuses a missing or bad value, naming the field', () => {
    for (const f of ['id', 'tenant_id', 'attempt_id', 'lesson_id']) expect(() => QuizAttemptLesson.from(row({ [f]: '' })), f).toThrow(new RegExp(f));
    for (const v of [0, -1, 1.5, '2']) expect(() => QuizAttemptLesson.from(row({ question_count: v })), String(v)).toThrow(/question_count/);
    expect(() => QuizAttemptLesson.from(null as never)).toThrow(/missing/);
  });

  it('is read inside one tenant: forTenant adds the tenant condition', () => {
    const where: unknown[][] = [];
    const q = { where: (...a: unknown[]) => { where.push(a); return q; } };
    new TenantContext().run({ tenantId: 't1' } as never, () => QuizAttemptLesson.forTenant(q));
    expect(where).toContainEqual(['tenant_id', 't1']);
  });
});
