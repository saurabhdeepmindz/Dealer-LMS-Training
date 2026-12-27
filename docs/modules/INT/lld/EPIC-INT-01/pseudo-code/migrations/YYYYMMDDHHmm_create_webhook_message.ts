/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/migrations/YYYYMMDDHHmm_create_webhook_message.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-011-BE-09
 * @story US-INT01-011
 * @contract none
 * @slice 11  @action TenantPolicyBuilder  @kind migration
 */

/**
 * Class RTM: ST-INT01-011-BE-09 | US-INT01-011 | none | criteria none of its own (platform controls apply)
 * @class CreateWebhookMessageMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateWebhookMessageMigration {

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-09
   * In plain words: create table webhook_message with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table webhook_message with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of webhook_message: id, tenant_id, subscription_id, event_id, event_type, state
    //       (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at
  }

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-09
   * In plain words: drop webhook_message in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop webhook_message in reverse order of creation (policy first, then table).
  }
}
