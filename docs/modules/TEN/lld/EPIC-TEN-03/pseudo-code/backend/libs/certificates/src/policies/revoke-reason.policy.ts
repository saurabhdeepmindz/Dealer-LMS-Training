/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/policies/revoke-reason.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-004-BE-03
 * @story US-TEN03-004
 * @contract none
 * @slice 4  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN03-004-BE-03 | US-TEN03-004 | none | criteria AC-SEC-TEN03-37-05
 * @class RevokeReasonPolicy
 * @owasp A03 AC-SEC-TEN03-37-05
 * Control (A03): A revoke reason with quote, comment or markup characters or line breaks is stored and shown as plain text [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform revokes a certificate with a written reason (phase 1)) in one small place, so that the services stay short. In short: reason of at least 5 characters, plain text, quote, comment and markup characters kept as text and line breaks removed; stored and shown as text
 * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RevokeReasonPolicy {

  /**
   * @story US-TEN03-004  @contract none  @subtask ST-TEN03-004-BE-03
   * In plain words: reason of at least 5 characters, plain text, quote, comment and markup characters kept as text and line breaks removed; stored and shown as text
   * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
   */
  assertReason(): void {
    // TODO: Reason of at least 5 characters, plain text, quote, comment and markup characters kept as
    //       text and line breaks removed; stored and shown as text
  }
}
