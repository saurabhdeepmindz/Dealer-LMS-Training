/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-event-publisher.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-011-BE-01
 * @story US-INT01-011
 * @contract none
 * @slice 11  @action OutboxWriter, TransactionHelper  @kind service
 */

/**
 * Class RTM: ST-INT01-011-BE-01 | US-INT01-011 | none | criteria none of its own (platform controls apply)
 * @class WebhookEventPublisher
 * In plain words: Does one job of the story: platform sends signed event messages from a queue and retries them (Later phase). In short: read the subscriptions of the tenant that chose the event (WebhookSubscriptionRepository.forEvent). The outbox entry becomes a queue message through OutboxDispatcher and ...
 * @dependencies WebhookSubscriptionRepository.forEvent (ST-INT01-010-BE-03); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); WebhookMessageRepository.insert (ST-INT01-011-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookEventPublisher {

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-01
   * In plain words: read the subscriptions of the tenant that chose the event (WebhookSubscriptionRepository.forEvent). The outbox entry becomes a queue message through OutboxDispatcher and ...
   * @dependencies WebhookSubscriptionRepository.forEvent (ST-INT01-010-BE-03); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); WebhookMessageRepository.insert (ST-INT01-011-BE-08)
   */
  publish(): void {
    // TODO: 1 Read the subscriptions of the tenant that chose the event
    //       (WebhookSubscriptionRepository.forEvent). The outbox entry becomes a queue message through
    //       OutboxDispatcher and MessageEnvelope.wrap (LLD-EPIC-PLT-02).
    // TODO: 2 OutboxWriter.add one message for each, in the same transaction as the change; nothing is
    //       written for an event not chosen.
    // TODO: 3 Insert the webhook_message row in state queued.
  }
}
