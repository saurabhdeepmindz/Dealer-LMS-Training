/**
 * @file    database.ts
 * @module  Assessment
 * @description The quiz attempt table over the platform SQL runner: every value is a binding and the tenant filter is always the first condition.
 * @status  built
 * @since   2026-12-28
 */
import type { SqlRunner } from '@libs/database';
import { QuizAttempt } from '../../models/quiz-attempt.model.js';
import type { QuizAttemptRow } from '../../models/quiz-attempt.model.js';
import { DuplicateAttemptError, QuizAttemptRepository, assertScore, assertTenant } from './contract.js';
import type { ScoreResult } from './contract.js';

const COLUMNS = 'id, tenant_id, customer_id, status, question_count, pass_mark_pct, language, started_at, submitted_at, correct_count, wrong_count, skipped_count, passed';
const SELECT = `SELECT ${COLUMNS} FROM quiz_attempt`;
const iso = (v: unknown): string | null => (v === null || v === undefined ? null : new Date(v as string | Date).toISOString());
const toAttempt = (r: Record<string, unknown>): QuizAttempt => QuizAttempt.from({ ...r, started_at: iso(r.started_at), submitted_at: iso(r.submitted_at) } as unknown as QuizAttemptRow);

export class DatabaseQuizAttemptRepository extends QuizAttemptRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async latestByCustomer(tenantId: string, customerId: string): Promise<QuizAttempt | undefined> {
    return this.one(`${SELECT} WHERE tenant_id = $1 AND customer_id = $2 AND status <> 'closed' ORDER BY started_at DESC LIMIT 1`, [tenantId, customerId]);
  }

  override async latestPassed(tenantId: string, customerId: string): Promise<QuizAttempt | undefined> {
    return this.one(`${SELECT} WHERE tenant_id = $1 AND customer_id = $2 AND status = 'passed' ORDER BY started_at DESC LIMIT 1`, [tenantId, customerId]);
  }

  override async countUsed(tenantId: string, customerId: string): Promise<number> {
    assertTenant(tenantId);
    const res = await this.db.query<{ total: unknown }>("SELECT count(*) AS total FROM quiz_attempt WHERE tenant_id = $1 AND customer_id = $2 AND status IN ('submitted', 'passed', 'not_passed')", [tenantId, customerId]);
    return Number(res.rows[0]?.total ?? 0);
  }

  override async findOwned(tenantId: string, customerId: string, attemptId: string): Promise<QuizAttempt | undefined> {
    return this.one(`${SELECT} WHERE tenant_id = $1 AND customer_id = $2 AND id = $3`, [tenantId, customerId, attemptId]);
  }

  override async lockOwned(tenantId: string, customerId: string, attemptId: string): Promise<QuizAttempt | undefined> {
    return this.one(`${SELECT} WHERE tenant_id = $1 AND customer_id = $2 AND id = $3 FOR UPDATE`, [tenantId, customerId, attemptId]);
  }

  override async insert(tenantId: string, row: QuizAttemptRow): Promise<QuizAttempt> {
    assertTenant(tenantId);
    if (row.tenant_id !== tenantId) throw new Error('QuizAttempt: a row for another tenant is refused');
    const m = QuizAttempt.from(row);
    try {
      const res = await this.db.query<Record<string, unknown>>(
        `INSERT INTO quiz_attempt (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8::timestamptz, $9::timestamptz, $10, $11, $12, $13) RETURNING ${COLUMNS}`,
        [m.id, tenantId, m.customer_id, m.status, m.question_count, m.pass_mark_pct, m.language, m.started_at, m.submitted_at, m.correct_count, m.wrong_count, m.skipped_count, m.passed],
      );
      return toAttempt(res.rows[0] as Record<string, unknown>);
    } catch (e) {
      if ((e as { code?: string }).code === '23505') throw new DuplicateAttemptError();
      throw e;
    }
  }

  override async close(tenantId: string, customerId: string, attemptId: string): Promise<number> {
    return this.change("UPDATE quiz_attempt SET status = 'closed' WHERE tenant_id = $1 AND customer_id = $2 AND id = $3 AND status = 'in_progress'", [tenantId, customerId, attemptId]);
  }

  override async moveToSubmitted(tenantId: string, customerId: string, attemptId: string, submittedAt: string): Promise<number> {
    return this.change("UPDATE quiz_attempt SET status = 'submitted', submitted_at = $4::timestamptz WHERE tenant_id = $1 AND customer_id = $2 AND id = $3 AND status = 'in_progress'", [tenantId, customerId, attemptId, submittedAt]);
  }

  override async markSubmitted(tenantId: string, attemptId: string, result: ScoreResult): Promise<number> {
    assertScore(result);
    return this.change(
      "UPDATE quiz_attempt SET correct_count = $3, wrong_count = $4, skipped_count = $5, passed = $6, status = CASE WHEN $6 THEN 'passed' ELSE 'not_passed' END WHERE tenant_id = $1 AND id = $2 AND status = 'submitted'",
      [tenantId, attemptId, result.correct, result.wrong, result.skipped, result.passed],
    );
  }

  private async one(sql: string, bindings: readonly unknown[]): Promise<QuizAttempt | undefined> {
    assertTenant(bindings[0]);
    const res = await this.db.query<Record<string, unknown>>(sql, bindings);
    return res.rows[0] ? toAttempt(res.rows[0]) : undefined;
  }

  private async change(sql: string, bindings: readonly unknown[]): Promise<number> {
    assertTenant(bindings[0]);
    const res = await this.db.query(sql, bindings);
    return res.rowCount ?? 0;
  }
}
