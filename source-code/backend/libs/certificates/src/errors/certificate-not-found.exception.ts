/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-not-found.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-002-BE-07
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS07-002-BE-07 | US-CUS07-002 | none | criteria AC-SEC-CUS-16-01
 * @class CertificateNotFoundException
 * CertificateNotFoundException: standard refusal 404 with the standard code NOT_FOUND. A named refusal; the platform error filter turns it into the standard error body.
 * In plain words: Said for another customer's certificate, another tenant's certificate and an id that never existed, in the same words, so nothing tells them apart; the
 * message holds no personal data and the reason is kept for the log only.
 * @dependencies none beyond the platform base (BaseException)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateNotFoundException extends BaseException {
  static readonly CODE = 'NOT_FOUND';
  static readonly MESSAGE = 'The item was not found.';

  constructor(reason?: unknown) {
    super(CertificateNotFoundException.CODE, CertificateNotFoundException.MESSAGE, 404, [], reason);
  }
}
