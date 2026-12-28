/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/repositories/quiz-attempt-lesson/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-09
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind repository
 */
import type { QuizAttemptLesson, QuizAttemptLessonRow } from '../../models/quiz-attempt-lesson.model.js';

/** Checks the tenant text the same way in the database repository and the stand-in. */
export const assertTenant = (tenantId: unknown): void => {
  if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('QuizAttemptLesson: a tenant is needed');
};

/**
 * Class RTM: ST-CUS06-007-BE-09 | US-CUS06-007 | none | criteria none of its own (platform controls apply)
 * @class QuizAttemptLessonRepository
 * In plain words: The only place that reads or writes the quiz_attempt_lesson table (the lessons to look at again); every query is tenant-scoped and built with bound values.
 * @dependencies TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export abstract class QuizAttemptLessonRepository {
  /** Saves the lessons of an attempt together; refuses a row of another tenant and a lesson twice in one attempt; an empty list changes nothing. */
  abstract insertMany(tenantId: string, rows: readonly QuizAttemptLessonRow[]): Promise<QuizAttemptLesson[]>;

  /** The lessons to look at again of one attempt of the tenant, in the order of the lesson id. */
  abstract listForAttempt(tenantId: string, attemptId: string): Promise<QuizAttemptLesson[]>;
}
