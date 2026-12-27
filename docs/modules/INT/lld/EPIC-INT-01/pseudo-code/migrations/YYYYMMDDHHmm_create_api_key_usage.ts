/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/migrations/YYYYMMDDHHmm_create_api_key_usage.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-008-BE-08
 * @story US-INT01-008
 * @contract none
 * @slice 8  @action TenantPolicyBuilder  @kind migration
 */

/**
 * Class RTM: ST-INT01-008-BE-08 | US-INT01-008 | none | criteria none of its own (platform controls apply)
 * @class CreateApiKeyUsageMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateApiKeyUsageMigration {

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-08
   * In plain words: create table api_key_usage with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table api_key_usage with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of api_key_usage: key_id, tenant_id, day, calls, refused
  }

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-08
   * In plain words: drop api_key_usage in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop api_key_usage in reverse order of creation (policy first, then table).
  }
}
