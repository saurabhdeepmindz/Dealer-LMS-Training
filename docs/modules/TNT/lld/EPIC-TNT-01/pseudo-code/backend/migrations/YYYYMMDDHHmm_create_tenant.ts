/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-001-BE-09
 * @story US-TNT01-001
 * @contract none
 * @slice 1  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT01-001-BE-09 | US-TNT01-001 | none | criteria none of its own (platform controls apply)
 * @class CreateTenantMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTenantMigration {

  /**
   * @story US-TNT01-001  @contract none  @subtask ST-TNT01-001-BE-09
   * In plain words: create table tenant with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table tenant with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
    // TODO: Columns of tenant: id, name, short_code (unique ignoring case), region, default_language,
    //       programme_name, timezone (default Asia/Kolkata), state (Active, Suspended, Offboarded), created_at,
    //       created_by
  }

  /**
   * @story US-TNT01-001  @contract none  @subtask ST-TNT01-001-BE-09
   * In plain words: drop tenant in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop tenant in reverse order of creation (policy first, then table).
  }
}
