/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_stage.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-001-BE-12
 * @story US-CNT01-001
 * @contract none (internal)
 * @slice 1  @action new  @kind migration
 */

/**
 * Class RTM: ST-CNT01-001-BE-12 | US-CNT01-001 | none (internal) | criteria AC-SEC-CNT01-27-02
 * @class CreateStageMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateStageMigration {

  /**
   * @story US-CNT01-001  @contract none (internal)  @subtask ST-CNT01-001-BE-12
   * In plain words: create table stage with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table stage with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of stage: id, tenant_id, name_en, name_hi (may be empty), position, created_at,
    //       updated_at. Unique on tenant and position.
  }

  /**
   * @story US-CNT01-001  @contract none (internal)  @subtask ST-CNT01-001-BE-12
   * In plain words: drop stage in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop stage in reverse order of creation (policy first, then table).
  }
}
