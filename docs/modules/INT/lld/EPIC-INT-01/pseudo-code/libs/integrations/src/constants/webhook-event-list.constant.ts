/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/constants/webhook-event-list.constant.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-010-BE-04
 * @story US-INT01-010
 * @contract none
 * @slice 10  @action -  @kind service
 */

/**
 * Class RTM: ST-INT01-010-BE-04 | US-INT01-010 | none | criteria none of its own (platform controls apply)
 * @class WebhookEventList
 * In plain words: The events the platform really sends.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookEventList {

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-04
   * In plain words: return stage.completed and certificate.issued (the first two events of the story); other events are added when their source epics exist and the tenant confirms (P-5).
   * @dependencies none
   */
  names(): void {
    // TODO: Return stage.completed and certificate.issued (the first two events of the story); other
    //       events are added when their source epics exist and the tenant confirms (P-5).
  }

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-04
   * In plain words: return true when the name is on names().
   * @dependencies none
   */
  isKnown(): void {
    // TODO: Return true when the name is on names().
  }
}
