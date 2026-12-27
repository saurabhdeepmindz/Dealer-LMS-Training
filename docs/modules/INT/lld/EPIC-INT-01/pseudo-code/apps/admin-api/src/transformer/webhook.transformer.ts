/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/transformer/webhook.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-010-BE-09
 * @story US-INT01-010
 * @contract none
 * @slice 10  @action ResponseMapper  @kind transformer
 */

/**
 * Class RTM: ST-INT01-010-BE-09 | US-INT01-010 | none | criteria none of its own (platform controls apply)
 * @class WebhookTransformer
 * In plain words: Builds the web address answers.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookTransformer {

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-09
   * In plain words: return id, address, events, createdAt and the events that can be chosen; never the secret or its path.
   * @dependencies none
   */
  toListItem(): void {
    // TODO: Return id, address, events, createdAt and the events that can be chosen; never the secret
    //       or its path.
  }

  /**
   * @story US-INT01-010  @contract none  @subtask ST-INT01-010-BE-09
   * In plain words: return the same fields plus the signing secret, once; the controller adds the no-store headers.
   * @dependencies none
   */
  toRegistered(): void {
    // TODO: Return the same fields plus the signing secret, once; the controller adds the no-store
    //       headers.
  }
}
