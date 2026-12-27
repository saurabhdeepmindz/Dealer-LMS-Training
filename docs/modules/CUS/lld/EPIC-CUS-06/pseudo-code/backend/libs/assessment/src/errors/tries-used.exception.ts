/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/tries-used.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-002-BE-05
 * @story US-CUS06-002
 * @contract none
 * @slice 2  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS06-002-BE-05 | US-CUS06-002 | none | criteria AC-SEC-CUS-15-01
 * @class TriesUsedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TriesUsedException {

  /**
   * @story US-CUS06-002  @contract none  @subtask ST-CUS06-002-BE-05
   * In plain words: carry the error code and a safe message; no name, number or code value in the message.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Carry the error code and a safe message; no name, number or code value in the message.
  }
}
