/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-03
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS06-007-BE-03 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02
 * @class CreateQuizAttemptLessonMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateQuizAttemptLessonMigration {

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-03
   * In plain words: create table quiz_attempt_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table quiz_attempt_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Create table quiz_answer_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Create table quiz_attempt_lesson_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
  }

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-03
   * In plain words: drop quiz_attempt_model, quiz_answer_model, quiz_attempt_lesson_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop quiz_attempt_model, quiz_answer_model, quiz_attempt_lesson_model in reverse order of
    //       creation (policy first, then table).
  }
}
