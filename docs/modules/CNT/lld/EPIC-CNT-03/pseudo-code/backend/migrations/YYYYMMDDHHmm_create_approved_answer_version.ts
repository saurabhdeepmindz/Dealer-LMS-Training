/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_approved_answer_version.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-001-BE-13
 * @story US-CNT03-001
 * @contract none (internal)
 * @slice 1  @action new  @kind migration
 */

/**
 * Class RTM: ST-CNT03-001-BE-13 | US-CNT03-001 | none (internal) | criteria AC-SEC-CNT03-31-08
 * @class CreateApprovedAnswerVersionMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateApprovedAnswerVersionMigration {

  /**
   * @story US-CNT03-001  @contract none (internal)  @subtask ST-CNT03-001-BE-13
   * In plain words: create table approved_answer_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table approved_answer_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
    // TODO: Create table approved_answer_version_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
  }

  /**
   * @story US-CNT03-001  @contract none (internal)  @subtask ST-CNT03-001-BE-13
   * In plain words: drop approved_answer_model, approved_answer_version_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop approved_answer_model, approved_answer_version_model in reverse order of creation
    //       (policy first, then table).
  }
}
