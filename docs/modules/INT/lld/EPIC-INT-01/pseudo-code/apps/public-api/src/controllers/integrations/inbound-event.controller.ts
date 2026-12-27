/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/public-api/src/controllers/integrations/inbound-event.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-011-BE-10
 * @story US-INT01-011
 * @contract none
 * @slice 11  @action SignatureGuard, ReplayGuard  @kind controller
 */

/**
 * Class RTM: ST-INT01-011-BE-10 | US-INT01-011 | none | criteria none of its own (platform controls apply)
 * @class InboundEventController
 * In plain words: The internal door through which a source epic hands an event to the platform.
 * @dependencies SignatureGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03); SignatureVerifier.verify (LLD-EPIC-PLT-01, ST-PLT01-017-BE-01); ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InboundEventController {

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-10
   * In plain words: SignatureGuard.canActivate (SignatureVerifier.verify with ReplayGuard.checkAndRemember): a wrong, changed or old signature, or a repeat, is refused (BadSignatureException). 1b The tenant ...
   * @dependencies SignatureGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03); SignatureVerifier.verify (LLD-EPIC-PLT-01, ST-PLT01-017-BE-01); ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02)
   */
  receive(): void {
    // TODO: 1 Accept only an internal caller (service identity); a customer, admin or key caller is
    //       refused.
    // TODO: 2 Validate the event with its schema (type on WebhookEventList, tenantId, data reference).
    // TODO: 3 Call WebhookEventPublisher.publish in the same transaction as the change that raised the
    //       event.
  }
}
