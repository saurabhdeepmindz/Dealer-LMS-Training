/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_missing_question.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-005-BE-10
 * @story US-CNT02-005
 * @contract none (internal)
 * @slice 5  @action new  @kind migration
 */

/**
 * Class RTM: ST-CNT02-005-BE-10 | US-CNT02-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class CreateMissingQuestionMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateMissingQuestionMigration {

  /**
   * @story US-CNT02-005  @contract none (internal)  @subtask ST-CNT02-005-BE-10
   * In plain words: create table missing_question_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table missing_question_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
  }

  /**
   * @story US-CNT02-005  @contract none (internal)  @subtask ST-CNT02-005-BE-10
   * In plain words: drop missing_question_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop missing_question_model in reverse order of creation (policy first, then table).
  }
}
