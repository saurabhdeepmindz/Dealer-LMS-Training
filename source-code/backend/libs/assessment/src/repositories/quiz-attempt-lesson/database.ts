/**
 * @file    database.ts
 * @module  Assessment
 * @description The table of the lessons to look at again over the platform SQL runner: every value is a binding and the tenant filter is always the first condition.
 * @status  built
 * @since   2026-12-28
 */
import type { SqlRunner } from '@libs/database';
import { QuizAttemptLesson } from '../../models/quiz-attempt-lesson.model.js';
import type { QuizAttemptLessonRow } from '../../models/quiz-attempt-lesson.model.js';
import { QuizAttemptLessonRepository, assertTenant } from './contract.js';

const COLUMNS = 'id, tenant_id, attempt_id, lesson_id, question_count';
const toLesson = (r: Record<string, unknown>): QuizAttemptLesson => QuizAttemptLesson.from(r as unknown as QuizAttemptLessonRow);

export class DatabaseQuizAttemptLessonRepository extends QuizAttemptLessonRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async insertMany(tenantId: string, rows: readonly QuizAttemptLessonRow[]): Promise<QuizAttemptLesson[]> {
    assertTenant(tenantId);
    for (const r of rows) if (r.tenant_id !== tenantId) throw new Error('QuizAttemptLesson: a row for another tenant is refused');
    const made: QuizAttemptLesson[] = [];
    for (const r of rows) {
      const m = QuizAttemptLesson.from(r);
      const res = await this.db.query<Record<string, unknown>>(`INSERT INTO quiz_attempt_lesson (${COLUMNS}) VALUES ($1, $2, $3, $4, $5) RETURNING ${COLUMNS}`, [m.id, tenantId, m.attempt_id, m.lesson_id, m.question_count]);
      made.push(toLesson(res.rows[0] as Record<string, unknown>));
    }
    return made;
  }

  override async listForAttempt(tenantId: string, attemptId: string): Promise<QuizAttemptLesson[]> {
    assertTenant(tenantId);
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM quiz_attempt_lesson WHERE tenant_id = $1 AND attempt_id = $2 ORDER BY lesson_id`, [tenantId, attemptId]);
    return res.rows.map(toLesson);
  }
}
