/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/errors/speech-unavailable.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-003-BE-04
 * @story US-CUS05-003
 * @contract none
 * @slice 3  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS05-003-BE-04 | US-CUS05-003 | none | criteria none of its own (platform controls apply)
 * @class SpeechUnavailableException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SpeechUnavailableException {

  /**
   * @story US-CUS05-003  @contract none  @subtask ST-CUS05-003-BE-04
   * In plain words: carry the error code and a safe message; no name, number or code value in the message.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Carry the error code and a safe message; no name, number or code value in the message.
  }
}
