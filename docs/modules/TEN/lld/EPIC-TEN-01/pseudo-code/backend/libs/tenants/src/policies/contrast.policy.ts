/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/policies/contrast.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-002-BE-06
 * @story US-TEN01-002
 * @contract none
 * @slice 2  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN01-002-BE-06 | US-TEN01-002 | none | criteria none of its own (platform controls apply)
 * @class ContrastPolicy
 * In plain words: Measures and checks the contrast of the brand colour with white text (AC-SEC-TEN01-33-03).
 * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContrastPolicy {

  /**
   * @story US-TEN01-002  @contract none  @subtask ST-TEN01-002-BE-06
   * In plain words: measures the contrast of a colour with white
   * @dependencies none
   */
  ratio(): void {
    // TODO: 1 Read the six-digit colour code; compute the relative luminance of the colour and of
    //       white as the web accessibility rule defines it; return (1.05) divided by (luminance of the
    //       colour + 0.05) (suggested: the standard WCAG formula).
    // TODO: 2 Contrast is measured against white text only (point P-8).
  }

  /**
   * @story US-TEN01-002  @contract none  @subtask ST-TEN01-002-BE-06
   * In plain words: refuses a colour that is too light
   * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
   */
  assertReadable(): void {
    // TODO: 1 First check the format of the code (six hexadecimal digits); a wrong format is a field
    //       error.
    // TODO: 2 Then call ratio; below 4.5 to 1 throw ValidationFailedException with a field error that
    //       carries the measured value (HF state: colour too light for white text).
    // TODO: 3 The server measures again whatever the page showed.
  }
}
