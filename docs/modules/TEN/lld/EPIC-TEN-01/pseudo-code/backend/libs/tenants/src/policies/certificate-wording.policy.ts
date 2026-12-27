/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/policies/certificate-wording.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-002-BE-07
 * @story US-TEN01-002
 * @contract none
 * @slice 2  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN01-002-BE-07 | US-TEN01-002 | none | criteria AC-SEC-TEN01-33-04
 * @class CertificateWordingPolicy
 * @owasp A03 AC-SEC-TEN01-33-04
 * Control (A03): A name or certificate wording with markup or script is stored and shown as plain text on every customer screen, the preview and the certificate [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform reads and saves the branding of a tenant (phase 1)) in one small place, so that the services stay short. In short: allow only the placeholders {name}, {programme}, {tenant}; markup or script is stored as plain text and shown as text by the customer pages, the preview and the certificate ...
 * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateWordingPolicy {

  /**
   * @story US-TEN01-002  @contract none  @subtask ST-TEN01-002-BE-07
   * In plain words: allow only the placeholders {name}, {programme}, {tenant}; markup or script is stored as plain text and shown as text by the customer pages, the preview and the certificate ...
   * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
   */
  assertPlaceholders(): void {
    // TODO: Allow only the placeholders {name}, {programme}, {tenant}; markup or script is stored as
    //       plain text and shown as text by the customer pages, the preview and the certificate
    //       (OutputEncoder.render on every screen)
  }
}
