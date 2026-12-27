/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant_provider_key_ref.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-002-BE-13
 * @story US-TNT02-002
 * @contract none
 * @slice 2  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT02-002-BE-13 | US-TNT02-002 | none | criteria none of its own (platform controls apply)
 * @class CreateTenantProviderKeyRefMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTenantProviderKeyRefMigration {

  /**
   * @story US-TNT02-002  @contract none  @subtask ST-TNT02-002-BE-13
   * In plain words: create table tenant_model_mapping with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table tenant_model_mapping with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
    // TODO: Columns of tenant_model_mapping: tenant_id, mode (default, own), parts, fallback_mode,
    //       version
    // TODO: Create table tenant_provider_key_ref with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
    // TODO: Columns of tenant_provider_key_ref: tenant_id, provider, secret_path, last_four, set_at
  }

  /**
   * @story US-TNT02-002  @contract none  @subtask ST-TNT02-002-BE-13
   * In plain words: drop tenant_model_mapping, tenant_provider_key_ref in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop tenant_model_mapping, tenant_provider_key_ref in reverse order of creation (policy
    //       first, then table).
  }
}
