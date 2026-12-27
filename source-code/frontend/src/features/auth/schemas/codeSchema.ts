/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/schemas/codeSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-010-FE-08
 * @story US-CUS01-010
 * @contract API-AUTH-03
 * @slice 10  @action new  @kind schema
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

/**
 * Class RTM: ST-CUS01-010-FE-08 | US-CUS01-010 | API-AUTH-03 | criteria AC-SEC-CUS-04-08
 * @class CodeSchema
 * @owasp A03 AC-SEC-CUS-04-08
 * Control (A03): Anything but digits is dropped and only six digits are sent [New (front end schema)]
 * In plain words: Checks the code in the browser.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CodeSchema {

  /**
   * @story US-CUS01-010  @contract API-AUTH-03  @subtask ST-CUS01-010-FE-08
   * In plain words: keeps only six digits
   * @dependencies none
   */
  parse(): void {
    // TODO: Drop every character that is not a digit; accept exactly six digits; return them as text.
  }
}
