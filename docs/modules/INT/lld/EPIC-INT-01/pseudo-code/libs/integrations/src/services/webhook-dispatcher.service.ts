/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-dispatcher.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-011-BE-04
 * @story US-INT01-011
 * @contract none
 * @slice 11  @action OutsideCallClient, SecurityEventEmitter, MaskedLogger  @kind service
 */

/**
 * Class RTM: ST-INT01-011-BE-04 | US-INT01-011 | none | criteria none of its own (platform controls apply)
 * @class WebhookDispatcher
 * @owasp A10 AC-SEC-INT01-X-24
 * Control (A10): Slow or failing receiver: time limit, longer waits, stop after a stated number, no internal detail in the tenant's log [Reuse OutsideCallClient.call (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform sends signed event messages from a queue and retries them (Later phase). In short: buildBody: the stable event id, the event type, the time and the tenant.
 * @dependencies WebhookSigner.sign (ST-INT01-011-BE-05); TenantAddressPolicy.assertPublicHttps (ST-INT01-010-BE-05); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); WebhookRetryPolicy.delayFor (ST-INT01-011-BE-06); WebhookMessageRepository.markRetry (ST-INT01-011-BE-08); WebhookMessageRepository.markFailed (ST-INT01-011-BE-08); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookDispatcher {

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-04
   * In plain words: buildBody: the stable event id, the event type, the time and the tenant.
   * @dependencies WebhookSigner.sign (ST-INT01-011-BE-05); TenantAddressPolicy.assertPublicHttps (ST-INT01-010-BE-05); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); WebhookRetryPolicy.delayFor (ST-INT01-011-BE-06); WebhookMessageRepository.markRetry (ST-INT01-011-BE-08); WebhookMessageRepository.markFailed (ST-INT01-011-BE-08); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
   */
  send(): void {
    // TODO: 1 buildBody: the stable event id, the event type, the time and the tenant.
    // TODO: 2 WebhookSigner.sign.
    // TODO: 3 OutsideCallClient.call with the time limit, the TenantAddressPolicy check again at
    //       sending and no redirect to a private target.
    // TODO: 4 On failure WebhookRetryPolicy.delayFor: longer waits, up to the stated number of tries,
    //       then markFailed and SecurityEventEmitter.emit raises the alarm.
    // TODO: 5 The try is logged with the answer code and a safe error text, no internal detail and no
    //       secret.
  }

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-04
   * In plain words: take the event type and the data the event carries from dataRef (plain data only).
   * @dependencies none
   */
  buildBody(): void {
    // TODO: 1 Take the event type and the data the event carries from dataRef (plain data only).
    // TODO: 2 Build the body with eventId (stable, the same on every retry), eventType, occurredAt and
    //       tenantId.
    // TODO: 3 Put no key, no secret and no personal value other than what the event carries.
  }

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-04
   * In plain words: compare the tenant of the message with the tenant of the subscription row.
   * @dependencies none
   */
  assertSameTenant(): void {
    // TODO: 1 Compare the tenant of the message with the tenant of the subscription row.
    // TODO: 2 When they differ throw CrossTenantMessageException, log it and send nothing.
  }
}
