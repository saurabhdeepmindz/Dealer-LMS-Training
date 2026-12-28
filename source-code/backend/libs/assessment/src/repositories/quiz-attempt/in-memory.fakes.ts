/**
 * @file    in-memory.fakes.ts
 * @module  Assessment
 * @description In-memory stand-in for the quiz attempt table (tests and the first run). The same rules as the table: one attempt in progress for each customer, a result written once.
 * @status  built
 * @since   2026-12-28
 */
import { QUIZ_ATTEMPT_COLUMNS, QuizAttempt } from '../../models/quiz-attempt.model.js';
import type { QuizAttemptRow } from '../../models/quiz-attempt.model.js';
import { DuplicateAttemptError, QuizAttemptRepository, assertScore, assertTenant } from './contract.js';
import type { ScoreResult } from './contract.js';

const copy = (a: QuizAttempt): QuizAttempt => QuizAttempt.from(Object.fromEntries(QUIZ_ATTEMPT_COLUMNS.map((k) => [k, (a as unknown as Record<string, unknown>)[k]])) as unknown as QuizAttemptRow);
const USED = ['submitted', 'passed', 'not_passed'];
const byStart = (a: QuizAttempt, b: QuizAttempt): number => Date.parse(b.started_at) - Date.parse(a.started_at);

export class InMemoryQuizAttemptRepository extends QuizAttemptRepository {
  private readonly rows: QuizAttempt[] = [];

  /** For the stand-in of the answer table only: the customer who owns an attempt of a tenant. */
  customerOf(tenantId: string, attemptId: string): string | undefined {
    return this.rows.find((r) => r.tenant_id === tenantId && r.id === attemptId)?.customer_id;
  }

  override async latestByCustomer(tenantId: string, customerId: string): Promise<QuizAttempt | undefined> {
    assertTenant(tenantId);
    return this.pick(this.rows.filter((r) => r.tenant_id === tenantId && r.customer_id === customerId && r.status !== 'closed').sort(byStart)[0]);
  }

  override async latestPassed(tenantId: string, customerId: string): Promise<QuizAttempt | undefined> {
    assertTenant(tenantId);
    return this.pick(this.rows.filter((r) => r.tenant_id === tenantId && r.customer_id === customerId && r.status === 'passed').sort(byStart)[0]);
  }

  override async countUsed(tenantId: string, customerId: string): Promise<number> {
    assertTenant(tenantId);
    return this.rows.filter((r) => r.tenant_id === tenantId && r.customer_id === customerId && USED.includes(r.status)).length;
  }

  override async findOwned(tenantId: string, customerId: string, attemptId: string): Promise<QuizAttempt | undefined> {
    assertTenant(tenantId);
    return this.pick(this.rows.find((r) => r.tenant_id === tenantId && r.customer_id === customerId && r.id === attemptId));
  }

  override async lockOwned(tenantId: string, customerId: string, attemptId: string): Promise<QuizAttempt | undefined> {
    return this.findOwned(tenantId, customerId, attemptId);
  }

  override async insert(tenantId: string, row: QuizAttemptRow): Promise<QuizAttempt> {
    assertTenant(tenantId);
    if (row.tenant_id !== tenantId) throw new Error('QuizAttempt: a row for another tenant is refused');
    const made = QuizAttempt.from(row);
    if (made.status === 'in_progress' && this.rows.some((r) => r.tenant_id === tenantId && r.customer_id === made.customer_id && r.status === 'in_progress')) throw new DuplicateAttemptError();
    if (this.rows.some((r) => r.id === made.id)) throw new Error('QuizAttempt: this id already exists');
    this.rows.push(made);
    return copy(made);
  }

  override async close(tenantId: string, customerId: string, attemptId: string): Promise<number> {
    assertTenant(tenantId);
    const r = this.rows.find((x) => x.tenant_id === tenantId && x.customer_id === customerId && x.id === attemptId && x.status === 'in_progress');
    if (!r) return 0;
    r.status = 'closed';
    return 1;
  }

  override async moveToSubmitted(tenantId: string, customerId: string, attemptId: string, submittedAt: string): Promise<number> {
    assertTenant(tenantId);
    const r = this.rows.find((x) => x.tenant_id === tenantId && x.customer_id === customerId && x.id === attemptId && x.status === 'in_progress');
    if (!r) return 0;
    r.status = 'submitted';
    r.submitted_at = submittedAt;
    return 1;
  }

  override async markSubmitted(tenantId: string, attemptId: string, result: ScoreResult): Promise<number> {
    assertTenant(tenantId);
    assertScore(result);
    const r = this.rows.find((x) => x.tenant_id === tenantId && x.id === attemptId && x.status === 'submitted');
    if (!r) return 0;
    Object.assign(r, { correct_count: result.correct, wrong_count: result.wrong, skipped_count: result.skipped, passed: result.passed, status: result.passed ? 'passed' : 'not_passed' });
    return 1;
  }

  private pick(r: QuizAttempt | undefined): QuizAttempt | undefined {
    return r ? copy(r) : undefined;
  }
}
