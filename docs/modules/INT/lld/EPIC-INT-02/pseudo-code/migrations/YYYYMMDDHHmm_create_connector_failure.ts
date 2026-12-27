/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_connector_failure.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-13
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action TenantPolicyBuilder  @kind migration
 */

/**
 * Class RTM: ST-INT02-006-BE-13 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class CreateConnectorFailureMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateConnectorFailureMigration {

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-13
   * In plain words: create table connector_failure with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table connector_failure with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of connector_failure: id, tenant_id, kind, occurred_at, safe_reason, attempts,
    //       job_ref
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-13
   * In plain words: drop connector_failure in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop connector_failure in reverse order of creation (policy first, then table).
  }
}
