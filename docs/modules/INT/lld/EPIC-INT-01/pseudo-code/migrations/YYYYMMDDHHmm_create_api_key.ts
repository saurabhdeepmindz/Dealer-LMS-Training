/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/migrations/YYYYMMDDHHmm_create_api_key.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-005-BE-01
 * @story US-INT01-005
 * @contract none
 * @slice 5  @action TenantPolicyBuilder  @kind migration
 */

/**
 * Class RTM: ST-INT01-005-BE-01 | US-INT01-005 | none | criteria none of its own (platform controls apply)
 * @class CreateApiKeyMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateApiKeyMigration {

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-01
   * In plain words: create table api_key with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table api_key with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
    // TODO: Columns of api_key: id, tenant_id, name, key_hash, key_end, allowed_actions (json),
    //       rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at
  }

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-01
   * In plain words: drop api_key in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop api_key in reverse order of creation (policy first, then table).
  }
}
