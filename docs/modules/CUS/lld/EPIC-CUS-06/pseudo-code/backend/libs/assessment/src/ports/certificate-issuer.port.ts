/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/certificate-issuer.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-005-BE-10
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS06-005-BE-10 | US-CUS06-005 | none | criteria none of its own (platform controls apply)
 * @class CertificateIssuerPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by CertificateIssueService of the certificate epic; called inside the submit transaction.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface CertificateIssuerPort {

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-10
   * In plain words: contract of issueIfEligible: input, answer and refusals as in the register of LLD section 3 (Implemented by CertificateIssueService of the certificate epic; called inside the submit ...
   * @dependencies none
   */
  // TODO: Contract of issueIfEligible: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by CertificateIssueService of the certificate epic; called inside the submit
  //       transaction.).
  issueIfEligible(): unknown;

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-10
   * In plain words: contract of currentFor: input, answer and refusals as in the register of LLD section 3 (Implemented by CertificateIssueService of the certificate epic; called inside the submit ...
   * @dependencies none
   */
  // TODO: Contract of currentFor: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by CertificateIssueService of the certificate epic; called inside the submit
  //       transaction.).
  currentFor(): unknown;
}
