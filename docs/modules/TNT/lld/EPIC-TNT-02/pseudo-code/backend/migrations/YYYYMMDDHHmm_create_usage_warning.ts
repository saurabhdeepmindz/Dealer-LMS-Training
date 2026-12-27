/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_usage_warning.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-005-BE-05
 * @story US-TNT02-005
 * @contract none
 * @slice 5  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT02-005-BE-05 | US-TNT02-005 | none | criteria none of its own (platform controls apply)
 * @class CreateUsageWarningMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateUsageWarningMigration {

  /**
   * @story US-TNT02-005  @contract none  @subtask ST-TNT02-005-BE-05
   * In plain words: create table usage_warning with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table usage_warning with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of usage_warning: tenant_id, capability, month, raised_at, sent_at
  }

  /**
   * @story US-TNT02-005  @contract none  @subtask ST-TNT02-005-BE-05
   * In plain words: drop usage_warning in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop usage_warning in reverse order of creation (policy first, then table).
  }
}
