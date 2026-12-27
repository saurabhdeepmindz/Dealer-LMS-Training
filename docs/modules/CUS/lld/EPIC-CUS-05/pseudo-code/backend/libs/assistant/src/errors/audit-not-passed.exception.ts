/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/errors/audit-not-passed.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-009-BE-05
 * @story US-CUS05-009
 * @contract none
 * @slice 9  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS05-009-BE-05 | US-CUS05-009 | none | criteria none of its own (platform controls apply)
 * @class AuditNotPassedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AuditNotPassedException {

  /**
   * @story US-CUS05-009  @contract none  @subtask ST-CUS05-009-BE-05
   * In plain words: carry the error code and a safe message; no name, number or code value in the message.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Carry the error code and a safe message; no name, number or code value in the message.
  }
}
