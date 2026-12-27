/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_question_version.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-001-BE-14
 * @story US-CNT02-001
 * @contract none (internal)
 * @slice 1  @action new  @kind migration
 */

/**
 * Class RTM: ST-CNT02-001-BE-14 | US-CNT02-001 | none (internal) | criteria AC-SEC-CNT02-30-04
 * @class CreateQuestionVersionMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateQuestionVersionMigration {

  /**
   * @story US-CNT02-001  @contract none (internal)  @subtask ST-CNT02-001-BE-14
   * In plain words: create table question_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table question_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Create table question_version_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
    // TODO: Create table question_option_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
  }

  /**
   * @story US-CNT02-001  @contract none (internal)  @subtask ST-CNT02-001-BE-14
   * In plain words: drop question_model, question_version_model, question_option_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop question_model, question_version_model, question_option_model in reverse order of
    //       creation (policy first, then table).
  }
}
