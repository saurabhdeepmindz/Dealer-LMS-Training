/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/background-worker/src/messages/webhook-send.message.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-011-BE-02
 * @story US-INT01-011
 * @contract none
 * @slice 11  @action PlainDataReader  @kind service
 */

/**
 * Class RTM: ST-INT01-011-BE-02 | US-INT01-011 | none | criteria none of its own (platform controls apply)
 * @class WebhookSendMessage
 * In plain words: The message the worker reads to send one event to one address.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookSendMessage {
  // TODO: Named in the LLD: schema: tenant, subscription id, event id, event type, data ref
  // TODO: Declare tenantId, subscriptionId, eventId, eventType and dataRef (a reference to plain event
  //       data, not the data); the schema is checked when it is read.
  // TODO: A message that does not fit the schema goes to the dead letter queue.
}
