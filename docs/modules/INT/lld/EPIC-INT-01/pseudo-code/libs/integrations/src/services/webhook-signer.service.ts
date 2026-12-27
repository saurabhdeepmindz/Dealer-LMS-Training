/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-signer.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-011-BE-05
 * @story US-INT01-011
 * @contract none
 * @slice 11  @action HmacSigner, SignatureVerifier  @kind service
 */

/**
 * Class RTM: ST-INT01-011-BE-05 | US-INT01-011 | none | criteria none of its own (platform controls apply)
 * @class WebhookSigner
 * @owasp A08 AC-SEC-INT01-X-18
 * Control (A08): Event messages signed with a time stamp; inbound signed calls with a wrong, changed or old signature are refused [Reuse HmacSigner.sign (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform sends signed event messages from a queue and retries them (Later phase). In short: read the signing secret (WebhookSecretService.read).
 * @dependencies WebhookSecretService.read (ST-INT01-007-BE-02); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookSigner {

  /**
   * @story US-INT01-011  @contract none  @subtask ST-INT01-011-BE-05
   * In plain words: read the signing secret (WebhookSecretService.read).
   * @dependencies WebhookSecretService.read (ST-INT01-007-BE-02); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
   */
  sign(): void {
    // TODO: 1 Read the signing secret (WebhookSecretService.read).
    // TODO: 2 HmacSigner.sign over the time stamp and the body; the headers carry the time stamp and
    //       the signature, so the receiver can check both and refuse an old copy.
  }
}
