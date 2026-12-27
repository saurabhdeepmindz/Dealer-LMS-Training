/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_offboarding_record.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-005-BE-09
 * @story US-TNT01-005
 * @contract none
 * @slice 5  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT01-005-BE-09 | US-TNT01-005 | none | criteria none of its own (platform controls apply)
 * @class CreateOffboardingRecordMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateOffboardingRecordMigration {

  /**
   * @story US-TNT01-005  @contract none  @subtask ST-TNT01-005-BE-09
   * In plain words: create table offboarding_record with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table offboarding_record with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of offboarding_record: tenant_id, reason, by_user, at, deletion_due_on,
    //       data_deleted_at
  }

  /**
   * @story US-TNT01-005  @contract none  @subtask ST-TNT01-005-BE-09
   * In plain words: drop offboarding_record in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop offboarding_record in reverse order of creation (policy first, then table).
  }
}
