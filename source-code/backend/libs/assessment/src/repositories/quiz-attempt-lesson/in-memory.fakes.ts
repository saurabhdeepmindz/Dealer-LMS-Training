/**
 * @file    in-memory.fakes.ts
 * @module  Assessment
 * @description In-memory stand-in for the table of the lessons to look at again (tests and the first run). The same rule as the table: one row for each lesson of an attempt.
 * @status  built
 * @since   2026-12-28
 */
import { QUIZ_ATTEMPT_LESSON_COLUMNS, QuizAttemptLesson } from '../../models/quiz-attempt-lesson.model.js';
import type { QuizAttemptLessonRow } from '../../models/quiz-attempt-lesson.model.js';
import { QuizAttemptLessonRepository, assertTenant } from './contract.js';

const copy = (l: QuizAttemptLesson): QuizAttemptLesson => QuizAttemptLesson.from(Object.fromEntries(QUIZ_ATTEMPT_LESSON_COLUMNS.map((k) => [k, (l as unknown as Record<string, unknown>)[k]])) as unknown as QuizAttemptLessonRow);

export class InMemoryQuizAttemptLessonRepository extends QuizAttemptLessonRepository {
  private readonly rows: QuizAttemptLesson[] = [];

  override async insertMany(tenantId: string, rows: readonly QuizAttemptLessonRow[]): Promise<QuizAttemptLesson[]> {
    assertTenant(tenantId);
    for (const r of rows) if (r.tenant_id !== tenantId) throw new Error('QuizAttemptLesson: a row for another tenant is refused');
    const made = rows.map((r) => QuizAttemptLesson.from(r));
    for (const m of made) {
      const twice = this.rows.some((r) => r.tenant_id === tenantId && r.attempt_id === m.attempt_id && r.lesson_id === m.lesson_id) || made.filter((x) => x.attempt_id === m.attempt_id && x.lesson_id === m.lesson_id).length > 1;
      if (twice) throw new Error('QuizAttemptLesson: this lesson is already in the attempt (a lesson twice in one attempt is refused)');
    }
    this.rows.push(...made);
    return made.map(copy);
  }

  override async listForAttempt(tenantId: string, attemptId: string): Promise<QuizAttemptLesson[]> {
    assertTenant(tenantId);
    return this.rows.filter((r) => r.tenant_id === tenantId && r.attempt_id === attemptId).sort((a, b) => a.lesson_id.localeCompare(b.lesson_id)).map(copy);
  }
}
