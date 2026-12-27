/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/errors/masking-failed.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-006-BE-07
 * @story US-CUS05-006
 * @contract none
 * @slice 6  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS05-006-BE-07 | US-CUS05-006 | none | criteria AC-SEC-CUS-05-X-05
 * @class MaskingFailedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MaskingFailedException {

  /**
   * @story US-CUS05-006  @contract none  @subtask ST-CUS05-006-BE-07
   * In plain words: carry the error code and a safe message; no name, number or code value in the message.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Carry the error code and a safe message; no name, number or code value in the message.
  }
}
