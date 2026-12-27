/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/schemas/serialSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-010-FE-07
 * @story US-CUS07-010
 * @contract none
 * @slice 10  @action new  @kind schema
 * @hf HF-CUS-24-certificate-check-page-public.html  (states: main, genuine, not-found, hindi-text)
 */

/**
 * Class RTM: ST-CUS07-010-FE-07 | US-CUS07-010 | none | criteria AC-SEC-CUS-24-06
 * @class serialSchema
 * In plain words: Checks a serial number before it is sent.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class serialSchema {

  /**
   * @story US-CUS07-010  @contract none  @subtask ST-CUS07-010-FE-07
   * In plain words: checks the serial
   * @dependencies none
   */
  parse(): void {
    // TODO: Accept the fixed pattern of the serial (same as the server) and refuse the rest with a
    //       field message; the server checks again.
  }
}
