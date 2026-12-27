/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_customer_import.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-11
 * @story US-INT02-008
 * @contract none
 * @slice 8  @action TenantPolicyBuilder  @kind migration
 */

/**
 * Class RTM: ST-INT02-008-BE-11 | US-INT02-008 | none | criteria none of its own (platform controls apply)
 * @class CreateCustomerImportMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateCustomerImportMigration {

  /**
   * @story US-INT02-008  @contract none  @subtask ST-INT02-008-BE-11
   * In plain words: create table customer_import with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table customer_import with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of customer_import: id, tenant_id, layout_id, file_ref, file_name, checksum,
    //       job_ref (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running,
    //       finished, failed), added, updated, refused, started_at, ended_at
  }

  /**
   * @story US-INT02-008  @contract none  @subtask ST-INT02-008-BE-11
   * In plain words: drop customer_import in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop customer_import in reverse order of creation (policy first, then table).
  }
}
