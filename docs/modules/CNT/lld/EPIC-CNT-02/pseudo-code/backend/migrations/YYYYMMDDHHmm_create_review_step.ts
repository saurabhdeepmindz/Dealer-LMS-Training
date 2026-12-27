/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_review_step.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-003-BE-13
 * @story US-CNT02-003
 * @contract none (internal)
 * @slice 3  @action new  @kind migration
 */

/**
 * Class RTM: ST-CNT02-003-BE-13 | US-CNT02-003 | none (internal) | criteria AC-SEC-CNT02-29-06
 * @class CreateReviewStepMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateReviewStepMigration {

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-13
   * In plain words: create table review_step_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table review_step_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
  }

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-13
   * In plain words: drop review_step_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop review_step_model in reverse order of creation (policy first, then table).
  }
}
