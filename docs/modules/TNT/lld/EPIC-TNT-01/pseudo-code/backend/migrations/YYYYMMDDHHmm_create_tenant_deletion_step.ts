/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant_deletion_step.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-006-BE-07
 * @story US-TNT01-006
 * @contract none
 * @slice 6  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT01-006-BE-07 | US-TNT01-006 | none | criteria none of its own (platform controls apply)
 * @class CreateTenantDeletionStepMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTenantDeletionStepMigration {

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-07
   * In plain words: create table tenant_deletion_step with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table tenant_deletion_step with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
    // TODO: Columns of tenant_deletion_step: tenant_id, step, done_at
  }

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-07
   * In plain words: drop tenant_deletion_step in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop tenant_deletion_step in reverse order of creation (policy first, then table).
  }
}
