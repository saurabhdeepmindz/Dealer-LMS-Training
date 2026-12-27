/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-file.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-003-BE-05
 * @story US-CUS07-003
 * @contract none
 * @slice 3  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS07-003-BE-05 | US-CUS07-003 | none | criteria AC-SEC-CUS-17-03
 * @class CertificateFileException
 * CertificateFileException: standard failure 503 with code CERTIFICATE_FILE_UNAVAILABLE. A named refusal of the download step.
 * In plain words: Thrown when the stored certificate file cannot be read or its checksum does not match; the certificate is not changed; the message is fixed and holds no
 * file reference, checksum or path, and the cause is kept for the log only.
 * @dependencies none beyond the platform base (BaseException)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateFileException extends BaseException {
  static readonly CODE = 'CERTIFICATE_FILE_UNAVAILABLE';
  static readonly MESSAGE = 'The certificate file could not be read.';

  constructor(cause?: unknown) {
    super(CertificateFileException.CODE, CertificateFileException.MESSAGE, 503, [], cause);
  }
}
