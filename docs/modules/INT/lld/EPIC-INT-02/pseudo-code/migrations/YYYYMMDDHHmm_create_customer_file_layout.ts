/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_customer_file_layout.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-007-BE-07
 * @story US-INT02-007
 * @contract none
 * @slice 7  @action TenantPolicyBuilder  @kind migration
 */

/**
 * Class RTM: ST-INT02-007-BE-07 | US-INT02-007 | none | criteria none of its own (platform controls apply)
 * @class CreateCustomerFileLayoutMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateCustomerFileLayoutMigration {

  /**
   * @story US-INT02-007  @contract none  @subtask ST-INT02-007-BE-07
   * In plain words: create table customer_file_layout with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table customer_file_layout with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
    // TODO: Columns of customer_file_layout: id, tenant_id, columns (json: name, header, required),
    //       format, updated_at
  }

  /**
   * @story US-INT02-007  @contract none  @subtask ST-INT02-007-BE-07
   * In plain words: drop customer_file_layout in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop customer_file_layout in reverse order of creation (policy first, then table).
  }
}
