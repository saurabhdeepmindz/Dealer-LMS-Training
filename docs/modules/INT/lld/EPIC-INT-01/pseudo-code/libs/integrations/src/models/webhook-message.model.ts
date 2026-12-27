/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/models/webhook-message.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-011-BE-07
 * @story US-INT01-011
 * @contract none
 * @slice 11  @action BaseModel  @kind model
 */

/**
 * Class RTM: ST-INT01-011-BE-07 | US-INT01-011 | none | criteria none of its own (platform controls apply)
 * @class WebhookMessage
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookMessage {
  // TODO: Table webhook_message: id, tenant_id, subscription_id, event_id, event_type, state (queued,
  //       sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at
  // TODO: Rule: Same tenant as the subscription (checked at send); the event id is stable so a
  //       receiver can ignore a second copy
}
