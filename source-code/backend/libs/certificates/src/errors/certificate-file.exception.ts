/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-file.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-003-BE-05
 * @story US-CUS07-003
 * @contract none
 * @slice 3  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS07-003-BE-05 | US-CUS07-003 | none | criteria AC-SEC-CUS-17-03
 * @class CertificateFileException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateFileException {

  /**
   * @story US-CUS07-003  @contract none  @subtask ST-CUS07-003-BE-05
   * In plain words: carry the error code and a safe message; no name, number or code value in the message.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Carry the error code and a safe message; no name, number or code value in the message.
  }
}
