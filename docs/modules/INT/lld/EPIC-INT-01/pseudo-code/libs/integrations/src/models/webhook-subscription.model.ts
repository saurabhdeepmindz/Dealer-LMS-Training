/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/models/webhook-subscription.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-010-BE-02
 * @story US-INT01-010
 * @contract none
 * @slice 10  @action BaseModel  @kind model
 */

/**
 * Class RTM: ST-INT01-010-BE-02 | US-INT01-010 | none | criteria none of its own (platform controls apply)
 * @class WebhookSubscription
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookSubscription {
  // TODO: Table webhook_subscription: id, tenant_id, address, events (json), secret_ref, created_by,
  //       created_at, removed_at
  // TODO: Rule: The signing secret is not here, only its path in the secrets store
}
