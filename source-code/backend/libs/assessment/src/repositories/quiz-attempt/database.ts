/**
 * @file    database.ts
 * @module  Assessment
 * @description The quiz attempt table as ObjectionJS queries on Knex: every value is a binding and the tenant filter is always the first condition.
 * @status  built
 * @since   2026-12-28
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import type { Knex } from 'knex';
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { QuizAttempt } from '../../models/quiz-attempt.model.js';
import type { QuizAttemptRow } from '../../models/quiz-attempt.model.js';
import { DuplicateAttemptError, QuizAttemptRepository, assertScore, assertTenant } from './contract.js';
import type { ScoreResult } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'customer_id', 'dealer_id', 'status', 'question_count', 'pass_mark_pct', 'language', 'started_at', 'submitted_at', 'correct_count', 'wrong_count', 'skipped_count', 'passed'];
const iso = (v: unknown): string | null => (v === null || v === undefined ? null : new Date(v as string | Date).toISOString());
const toAttempt = (row: object): QuizAttempt => {
  const r = columnsOf(row);
  return QuizAttempt.from({ ...r, started_at: iso(r.started_at), submitted_at: iso(r.submitted_at) } as unknown as QuizAttemptRow);
};
const read = (trx: Knex.Transaction, tenantId: string, customerId: string) => QuizAttempt.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('customer_id', customerId);

/** The query builder wraps a database error: the PostgreSQL code is on the wrapped one. */
const isUniqueViolation = (e: unknown): boolean => ((e as { nativeError?: { code?: string } }).nativeError?.code ?? (e as { code?: string }).code) === '23505';

export class DatabaseQuizAttemptRepository extends QuizAttemptRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async latestByCustomer(tenantId: string, customerId: string): Promise<QuizAttempt | undefined> {
    return this.one(tenantId, (trx) => read(trx, tenantId, customerId).whereNot('status', 'closed').orderBy('started_at', 'desc').limit(1).first());
  }

  override async latestPassed(tenantId: string, customerId: string): Promise<QuizAttempt | undefined> {
    return this.one(tenantId, (trx) => read(trx, tenantId, customerId).where('status', 'passed').orderBy('started_at', 'desc').limit(1).first());
  }

  override async countUsed(tenantId: string, customerId: string): Promise<number> {
    assertTenant(tenantId);
    return this.db.run(async (trx) => {
      const rows = await QuizAttempt.query(trx).count('* as total').where('tenant_id', tenantId).where('customer_id', customerId).whereIn('status', ['submitted', 'passed', 'not_passed']);
      return Number((rows[0] as unknown as { total?: unknown })?.total ?? 0);
    });
  }

  override async findOwned(tenantId: string, customerId: string, attemptId: string): Promise<QuizAttempt | undefined> {
    return this.one(tenantId, (trx) => read(trx, tenantId, customerId).where('id', attemptId).first());
  }

  override async lockOwned(tenantId: string, customerId: string, attemptId: string): Promise<QuizAttempt | undefined> {
    return this.one(tenantId, (trx) => read(trx, tenantId, customerId).where('id', attemptId).forUpdate().first());
  }

  override async insert(tenantId: string, row: QuizAttemptRow): Promise<QuizAttempt> {
    assertTenant(tenantId);
    if (row.tenant_id !== tenantId) throw new Error('QuizAttempt: a row for another tenant is refused');
    const m = QuizAttempt.from(row);
    const values = { id: m.id, tenant_id: tenantId, customer_id: m.customer_id, dealer_id: m.dealer_id ?? null, status: m.status, question_count: m.question_count, pass_mark_pct: m.pass_mark_pct, language: m.language, started_at: m.started_at, submitted_at: m.submitted_at, correct_count: m.correct_count, wrong_count: m.wrong_count, skipped_count: m.skipped_count, passed: m.passed };
    try {
      // A savepoint: a refusal must leave the caller's transaction usable.
      return await this.db.run((trx) => trx.transaction(async (step) => toAttempt(await QuizAttempt.query(step).insert(values as never).returning(COLUMNS))));
    } catch (e) {
      if (isUniqueViolation(e)) throw new DuplicateAttemptError();
      throw e;
    }
  }

  override async close(tenantId: string, customerId: string, attemptId: string): Promise<number> {
    return this.change(tenantId, (trx) =>
      QuizAttempt.query(trx).patch({ status: 'closed' } as never).where('tenant_id', tenantId).where('customer_id', customerId).where('id', attemptId).where('status', 'in_progress'),
    );
  }

  override async moveToSubmitted(tenantId: string, customerId: string, attemptId: string, submittedAt: string): Promise<number> {
    return this.change(tenantId, (trx) =>
      QuizAttempt.query(trx).patch({ status: 'submitted', submitted_at: submittedAt } as never).where('tenant_id', tenantId).where('customer_id', customerId).where('id', attemptId).where('status', 'in_progress'),
    );
  }

  override async markSubmitted(tenantId: string, attemptId: string, result: ScoreResult): Promise<number> {
    assertScore(result);
    return this.change(tenantId, (trx) =>
      QuizAttempt.query(trx)
        .patch({ correct_count: result.correct, wrong_count: result.wrong, skipped_count: result.skipped, passed: result.passed, status: trx.raw("CASE WHEN ? THEN 'passed' ELSE 'not_passed' END", [result.passed]) } as never)
        .where('tenant_id', tenantId).where('id', attemptId).where('status', 'submitted'),
    );
  }

  private async one(tenantId: string, query: (trx: Knex.Transaction) => PromiseLike<QuizAttempt | undefined>): Promise<QuizAttempt | undefined> {
    assertTenant(tenantId);
    return this.db.run(async (trx) => {
      const row = await query(trx);
      return row ? toAttempt(row) : undefined;
    });
  }

  private async change(tenantId: string, query: (trx: Knex.Transaction) => PromiseLike<number>): Promise<number> {
    assertTenant(tenantId);
    return this.db.run(async (trx) => query(trx));
  }
}
