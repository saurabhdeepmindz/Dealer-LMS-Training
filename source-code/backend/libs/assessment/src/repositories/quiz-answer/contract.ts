/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/repositories/quiz-answer/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-08
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind repository
 */
import type { QuizAnswer, QuizAnswerRow } from '../../models/quiz-answer.model.js';

/** Checks the tenant text the same way in the database repository and the stand-in. */
export const assertTenant = (tenantId: unknown): void => {
  if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('QuizAnswer: a tenant is needed');
};

/** Checks an option the same way in both: 1, 2, 3 or none (a skip). */
export const assertOption = (option: unknown): void => {
  if (option !== null && option !== 1 && option !== 2 && option !== 3) throw new Error('QuizAnswer: the option must be 1, 2, 3 or none');
};

/**
 * Class RTM: ST-CUS06-007-BE-08 | US-CUS06-007 | none | criteria AC-SEC-CUS-12-03
 * @class QuizAnswerRepository
 * In plain words: The only place that reads or writes the quiz_answer table; every query is tenant-scoped and built with bound values. Rows are made empty at the draw and filled one by one; the right option is never stored here.
 * @dependencies TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export abstract class QuizAnswerRepository {
  /** Saves the drawn rows of a new attempt (empty answers); refuses a row of another tenant and a question twice in one attempt. */
  abstract insertDrawn(tenantId: string, rows: readonly QuizAnswerRow[]): Promise<QuizAnswer[]>;

  /** Saves the option chosen (1, 2, 3) or a skip (none) for one question of one attempt; says how many rows changed (0 when the question is not in the attempt). */
  abstract upsert(tenantId: string, attemptId: string, questionId: string, option: 1 | 2 | 3 | null, answeredAt: string): Promise<number>;

  /** The rows of an attempt in the order of the screen. */
  abstract listForAttempt(tenantId: string, attemptId: string): Promise<QuizAnswer[]>;

  /** The ids of the questions the customer was given in earlier attempts of this tenant. */
  abstract seenQuestionIds(tenantId: string, customerId: string): Promise<string[]>;

  /** Removes the rows of one attempt of the tenant; says how many were removed. */
  abstract clearForAttempt(tenantId: string, attemptId: string): Promise<number>;
}
