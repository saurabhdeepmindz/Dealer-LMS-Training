/**
 * @file    database.ts
 * @module  Assessment
 * @description The quiz answer table over the platform SQL runner: every value is a binding and the tenant filter is always the first condition.
 * @status  built
 * @since   2026-12-28
 */
import type { SqlRunner } from '@libs/database';
import { QuizAnswer } from '../../models/quiz-answer.model.js';
import type { QuizAnswerRow } from '../../models/quiz-answer.model.js';
import { QuizAnswerRepository, assertOption, assertTenant } from './contract.js';

const COLUMNS = 'id, tenant_id, attempt_id, question_id, question_version, number, option_chosen, skipped, answered_at';
const iso = (v: unknown): string | null => (v === null || v === undefined ? null : new Date(v as string | Date).toISOString());
const toAnswer = (r: Record<string, unknown>): QuizAnswer => QuizAnswer.from({ ...r, answered_at: iso(r.answered_at) } as unknown as QuizAnswerRow);

export class DatabaseQuizAnswerRepository extends QuizAnswerRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async insertDrawn(tenantId: string, rows: readonly QuizAnswerRow[]): Promise<QuizAnswer[]> {
    assertTenant(tenantId);
    for (const r of rows) if (r.tenant_id !== tenantId) throw new Error('QuizAnswer: a row for another tenant is refused');
    const made: QuizAnswer[] = [];
    for (const r of rows) {
      const m = QuizAnswer.from(r);
      const res = await this.db.query<Record<string, unknown>>(
        `INSERT INTO quiz_answer (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::timestamptz) RETURNING ${COLUMNS}`,
        [m.id, tenantId, m.attempt_id, m.question_id, m.question_version, m.number, m.option_chosen, m.skipped, m.answered_at],
      );
      made.push(toAnswer(res.rows[0] as Record<string, unknown>));
    }
    return made;
  }

  override async upsert(tenantId: string, attemptId: string, questionId: string, option: 1 | 2 | 3 | null, answeredAt: string): Promise<number> {
    assertTenant(tenantId);
    assertOption(option);
    const res = await this.db.query('UPDATE quiz_answer SET option_chosen = $4, skipped = $5, answered_at = $6::timestamptz WHERE tenant_id = $1 AND attempt_id = $2 AND question_id = $3', [tenantId, attemptId, questionId, option, option === null, answeredAt]);
    return res.rowCount ?? 0;
  }

  override async listForAttempt(tenantId: string, attemptId: string): Promise<QuizAnswer[]> {
    assertTenant(tenantId);
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM quiz_answer WHERE tenant_id = $1 AND attempt_id = $2 ORDER BY number`, [tenantId, attemptId]);
    return res.rows.map(toAnswer);
  }

  override async seenQuestionIds(tenantId: string, customerId: string): Promise<string[]> {
    assertTenant(tenantId);
    const res = await this.db.query<{ question_id: string }>('SELECT DISTINCT w.question_id FROM quiz_answer w JOIN quiz_attempt t ON t.tenant_id = w.tenant_id AND t.id = w.attempt_id WHERE t.tenant_id = $1 AND t.customer_id = $2', [tenantId, customerId]);
    return res.rows.map((r) => String(r.question_id));
  }

  override async clearForAttempt(tenantId: string, attemptId: string): Promise<number> {
    assertTenant(tenantId);
    const res = await this.db.query('DELETE FROM quiz_answer WHERE tenant_id = $1 AND attempt_id = $2', [tenantId, attemptId]);
    return res.rowCount ?? 0;
  }
}
