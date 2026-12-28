/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/repositories/quiz-attempt/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-07
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind repository
 */
import type { QuizAttempt, QuizAttemptRow } from '../../models/quiz-attempt.model.js';

/** What the scoring step writes once: the counts and whether the customer passed. */
export interface ScoreResult {
  readonly correct: number;
  readonly wrong: number;
  readonly skipped: number;
  readonly passed: boolean;
}

/** Said when the customer already has an attempt in progress: the partial unique index is the second lock of the start. */
export class DuplicateAttemptError extends Error {
  constructor() {
    super('QuizAttempt: this customer already has an attempt in progress');
    this.name = 'DuplicateAttemptError';
  }
}

/** Checks the tenant text the same way in the database repository and the stand-in. */
export const assertTenant = (tenantId: unknown): void => {
  if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('QuizAttempt: a tenant is needed');
};

/** Checks a result the same way in both. */
export const assertScore = (r: ScoreResult): void => {
  for (const n of [r?.correct, r?.wrong, r?.skipped]) if (!Number.isInteger(n) || (n as number) < 0) throw new Error('QuizAttempt: the counts of a result must be whole numbers, 0 or more');
  if (typeof r.passed !== 'boolean') throw new Error('QuizAttempt: passed must be true or false');
};

/**
 * Class RTM: ST-CUS06-007-BE-07 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02, AC-SEC-CUS-06-X-05, AC-SEC-CUS-13-02
 * @class QuizAttemptRepository
 * @owasp A01 AC-SEC-CUS-06-X-02
 * @owasp A04 AC-SEC-CUS-06-X-05
 * @owasp A04 AC-SEC-CUS-13-02
 * Control (A01): Every read and write of attempts and answers - when it runs : it is limited to the signed-in customer's own tenant and own records. [Reuse BaseModel and TenantContext (LLD-EPIC-PLT-01)]
 * Control (A04): The stored score and result - when a request tries to change them after submit : no route allows it; only the platform's scoring writes them. [New]
 * Control (A04): A submit sent twice at the same moment without a key - when both arrive : the attempt row is locked and only one scoring is stored. [New]
 * In plain words: The only place that reads or writes the quiz_attempt table; every query is tenant-scoped and built with bound values. A read for an owner needs the tenant, the customer and the id together, so another customer's attempt gives nothing. lockOwned takes the row lock of a submit; the result is written by two conditional updates (moveToSubmitted, then markSubmitted) that hold the expected status, so only one caller can win and a stored result is never written twice.
 * @dependencies BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export abstract class QuizAttemptRepository {
  /** The newest attempt of the customer that is not closed (in progress, submitted, passed or not passed), or nothing. */
  abstract latestByCustomer(tenantId: string, customerId: string): Promise<QuizAttempt | undefined>;

  /** A passed attempt of the customer (the newest), or nothing. */
  abstract latestPassed(tenantId: string, customerId: string): Promise<QuizAttempt | undefined>;

  /** How many tries the customer used: the submitted, passed and not passed attempts (a closed or an in-progress attempt is not a try). */
  abstract countUsed(tenantId: string, customerId: string): Promise<number>;

  /** The attempt with this id, only when it belongs to this customer of this tenant; nothing otherwise. */
  abstract findOwned(tenantId: string, customerId: string, attemptId: string): Promise<QuizAttempt | undefined>;

  /** The same read with a row lock until the end of the transaction (select for update), so two submits at the same moment are handled one after the other. */
  abstract lockOwned(tenantId: string, customerId: string, attemptId: string): Promise<QuizAttempt | undefined>;

  /** Saves a new attempt; refuses a row of another tenant; throws DuplicateAttemptError when the customer already has an attempt in progress. */
  abstract insert(tenantId: string, row: QuizAttemptRow): Promise<QuizAttempt>;

  /** Closes an attempt in progress of this customer (one conditional update); says how many rows changed (0 or 1). */
  abstract close(tenantId: string, customerId: string, attemptId: string): Promise<number>;

  /** Moves an attempt in progress to submitted and keeps the time (one conditional update); says how many rows changed (0 or 1). */
  abstract moveToSubmitted(tenantId: string, customerId: string, attemptId: string, submittedAt: string): Promise<number>;

  /** Writes the result once, only to a submitted attempt, and sets passed or not passed (one conditional update); says how many rows changed (0 or 1). */
  abstract markSubmitted(tenantId: string, attemptId: string, result: ScoreResult): Promise<number>;
}
