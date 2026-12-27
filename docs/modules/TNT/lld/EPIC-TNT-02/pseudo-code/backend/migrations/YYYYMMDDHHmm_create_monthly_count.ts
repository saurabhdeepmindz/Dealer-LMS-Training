/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_monthly_count.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-004-BE-10
 * @story US-TNT02-004
 * @contract none
 * @slice 4  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT02-004-BE-10 | US-TNT02-004 | none | criteria none of its own (platform controls apply)
 * @class CreateMonthlyCountMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateMonthlyCountMigration {

  /**
   * @story US-TNT02-004  @contract none  @subtask ST-TNT02-004-BE-10
   * In plain words: create table usage_record with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table usage_record with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of usage_record: use_id (unique), tenant_id, capability, engine, amount, used_at
    // TODO: Create table monthly_count with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of monthly_count: tenant_id, month, capability, amount, updated_at
  }

  /**
   * @story US-TNT02-004  @contract none  @subtask ST-TNT02-004-BE-10
   * In plain words: drop usage_record, monthly_count in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop usage_record, monthly_count in reverse order of creation (policy first, then table).
  }
}
