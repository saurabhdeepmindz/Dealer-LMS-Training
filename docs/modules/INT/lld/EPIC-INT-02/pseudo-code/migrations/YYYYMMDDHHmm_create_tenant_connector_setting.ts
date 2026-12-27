/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_tenant_connector_setting.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-002-BE-01
 * @story US-INT02-002
 * @contract none
 * @slice 2  @action TenantPolicyBuilder  @kind migration
 */

/**
 * Class RTM: ST-INT02-002-BE-01 | US-INT02-002 | none | criteria none of its own (platform controls apply)
 * @class CreateTenantConnectorSettingMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTenantConnectorSettingMigration {

  /**
   * @story US-INT02-002  @contract none  @subtask ST-INT02-002-BE-01
   * In plain words: create table tenant_connector_setting with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table tenant_connector_setting with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
    // TODO: Columns of tenant_connector_setting: id, tenant_id, kind, provider_key, settings (json of
    //       non-secret values), secret_refs (json: name to reference), updated_by, updated_at,
    //       last_test_result, last_test_at
  }

  /**
   * @story US-INT02-002  @contract none  @subtask ST-INT02-002-BE-01
   * In plain words: drop tenant_connector_setting in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop tenant_connector_setting in reverse order of creation (policy first, then table).
  }
}
