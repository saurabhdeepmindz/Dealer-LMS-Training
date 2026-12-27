/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-issue-failed.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-14
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS07-001-BE-14 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-03
 * @class CertificateIssueFailedException
 * CertificateIssueFailedException: standard failure 500 with code CERTIFICATE_ISSUE_FAILED. A named failure of the issue step.
 * In plain words: Thrown by the issue service when any step fails, so the caller's transaction rolls back and the quiz result and the certificate are both not saved; the
 * message is fixed and holds no name, number, serial or key, and the cause is kept for the log only.
 * @dependencies none beyond the platform base (BaseException)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateIssueFailedException extends BaseException {
  static readonly CODE = 'CERTIFICATE_ISSUE_FAILED';
  static readonly MESSAGE = 'The certificate could not be issued.';

  constructor(cause?: unknown) {
    super(CertificateIssueFailedException.CODE, CertificateIssueFailedException.MESSAGE, 500, [], cause);
  }
}
