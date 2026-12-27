/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_refused_row.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-009-BE-16
 * @story US-INT02-009
 * @contract none
 * @slice 9  @action TenantPolicyBuilder  @kind migration
 */

/**
 * Class RTM: ST-INT02-009-BE-16 | US-INT02-009 | none | criteria none of its own (platform controls apply)
 * @class CreateRefusedRowMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateRefusedRowMigration {

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-16
   * In plain words: create table refused_row with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table refused_row with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of refused_row: id, tenant_id, import_id, row_number, customer_id, field, reason,
    //       name_masked, phone_masked
  }

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-16
   * In plain words: drop refused_row in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop refused_row in reverse order of creation (policy first, then table).
  }
}
