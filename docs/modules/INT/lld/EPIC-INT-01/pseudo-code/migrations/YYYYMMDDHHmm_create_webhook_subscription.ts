/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/migrations/YYYYMMDDHHmm_create_webhook_subscription.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-010-BE-01
 * @story US-INT01-010
 * @contract none
 * @slice 10  @action TenantPolicyBuilder  @kind migration
 */

/**
 * Class RTM: ST-INT01-010-BE-01 | US-INT01-010 | none | criteria none of its own (platform controls apply)
 * @class CreateWebhookSubscriptionMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateWebhookSubscriptionMigration {

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-01
   * In plain words: create table webhook_subscription with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table webhook_subscription with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
    // TODO: Columns of webhook_subscription: id, tenant_id, address, events (json), secret_ref,
    //       created_by, created_at, removed_at
  }

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-01
   * In plain words: drop webhook_subscription in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop webhook_subscription in reverse order of creation (policy first, then table).
  }
}
