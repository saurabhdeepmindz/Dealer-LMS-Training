/**
 * @file    database.ts
 * @module  Assessment
 * @description The table of the lessons to look at again as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition.
 * @status  built
 * @since   2026-12-28
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { QuizAttemptLesson } from '../../models/quiz-attempt-lesson.model.js';
import type { QuizAttemptLessonRow } from '../../models/quiz-attempt-lesson.model.js';
import { QuizAttemptLessonRepository, assertTenant } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'attempt_id', 'lesson_id', 'question_count'];
const toLesson = (row: object): QuizAttemptLesson => QuizAttemptLesson.from(columnsOf(row) as unknown as QuizAttemptLessonRow);

export class DatabaseQuizAttemptLessonRepository extends QuizAttemptLessonRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async insertMany(tenantId: string, rows: readonly QuizAttemptLessonRow[]): Promise<QuizAttemptLesson[]> {
    assertTenant(tenantId);
    for (const r of rows) if (r.tenant_id !== tenantId) throw new Error('QuizAttemptLesson: a row for another tenant is refused');
    if (rows.length === 0) return [];
    const checked = rows.map((r) => QuizAttemptLesson.from(r));
    return this.db.run(async (trx) => {
      const made: QuizAttemptLesson[] = [];
      for (const m of checked) {
        const row = { id: m.id, tenant_id: tenantId, attempt_id: m.attempt_id, lesson_id: m.lesson_id, question_count: m.question_count };
        made.push(toLesson(await QuizAttemptLesson.query(trx).insert(row as never).returning(COLUMNS)));
      }
      return made;
    });
  }

  override async listForAttempt(tenantId: string, attemptId: string): Promise<QuizAttemptLesson[]> {
    assertTenant(tenantId);
    return this.db.run(async (trx) => (await QuizAttemptLesson.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('attempt_id', attemptId).orderBy('lesson_id')).map(toLesson));
  }
}
