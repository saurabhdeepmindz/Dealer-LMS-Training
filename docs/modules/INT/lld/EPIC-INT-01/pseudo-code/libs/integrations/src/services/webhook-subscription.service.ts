/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-subscription.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-010-BE-06
 * @story US-INT01-010
 * @contract none
 * @slice 10  @action TransactionHelper, AuditWriter  @kind service
 */

/**
 * Class RTM: ST-INT01-010-BE-06 | US-INT01-010 | none | criteria none of its own (platform controls apply)
 * @class WebhookSubscriptionService
 * In plain words: Does one job of the story: tenant Administrator registers web addresses and chooses events (Later phase). In short: WebhookEventList.isKnown for each event: at least one, each on the list the platform really sends.
 * @dependencies WebhookEventList.isKnown (ST-INT01-010-BE-04); TenantAddressPolicy.assertPublicHttps (ST-INT01-010-BE-05); WebhookSecretService.create (ST-INT01-007-BE-02); WebhookSubscriptionRepository.insert (ST-INT01-010-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); WebhookSubscriptionRepository.listForTenant (ST-INT01-010-BE-03); WebhookEventList.names (ST-INT01-010-BE-04); WebhookSecretService.remove (ST-INT01-007-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookSubscriptionService {

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-06
   * In plain words: WebhookEventList.isKnown for each event: at least one, each on the list the platform really sends.
   * @dependencies WebhookEventList.isKnown (ST-INT01-010-BE-04); TenantAddressPolicy.assertPublicHttps (ST-INT01-010-BE-05); WebhookSecretService.create (ST-INT01-007-BE-02); WebhookSubscriptionRepository.insert (ST-INT01-010-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01)
   */
  register(): void {
    // TODO: 1 WebhookEventList.isKnown for each event: at least one, each on the list the platform
    //       really sends.
    // TODO: 2 TenantAddressPolicy.assertPublicHttps: https, a valid public host (at most 2000
    //       characters); an internal or private target is refused at registration.
    // TODO: 3 WebhookSecretService.create (slice 7).
    // TODO: 4 TransactionHelper.run: insert the subscription with the secret path and
    //       IntegrationAuditRecorder.record in one step.
    // TODO: 5 Return the secret once.
  }

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-06
   * In plain words: read the tenant's addresses with WebhookSubscriptionRepository.listForTenant (not removed).
   * @dependencies WebhookSubscriptionRepository.listForTenant (ST-INT01-010-BE-03); WebhookEventList.names (ST-INT01-010-BE-04)
   */
  list(): void {
    // TODO: 1 Read the tenant's addresses with WebhookSubscriptionRepository.listForTenant (not
    //       removed).
    // TODO: 2 Add the list of events that can be chosen (WebhookEventList.names) to the answer; never
    //       the secret path.
  }

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-06
   * In plain words: find the subscription of the tenant; not found answers 404 as for a missing one.
   * @dependencies TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); WebhookSecretService.remove (ST-INT01-007-BE-02)
   */
  remove(): void {
    // TODO: 1 Find the subscription of the tenant; not found answers 404 as for a missing one.
    // TODO: 2 TransactionHelper.run: mark it removed, delete its secret with
    //       WebhookSecretService.remove and write the audit entry; messages still queued for it are marked
    //       failed 'address removed'.
  }
}
