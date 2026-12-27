/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/check-answer.builder.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-005-BE-06
 * @story US-CUS07-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS07-005-BE-06 | US-CUS07-005 | none | criteria AC-SEC-CUS-24-04, AC-SEC-CUS-24-08
 * @class CheckAnswerBuilder
 * @owasp A04 AC-SEC-CUS-24-08
 * @owasp A07 AC-SEC-CUS-24-04
 * Control (A04): Serial numbers are issued in order - when someone tries serial numbers one after another : the rate limit stops them and no response shows more than the minimum data. [New]
 * Control (A07): An unknown serial number and a changed signed code - when each is checked : the answer text and the response size are the same, so the caller cannot tell which case it was. [New]
 * In plain words: Does one job of the story: anyone can check a certificate on a public page and learn only the minimum.
 * @dependencies PublicCertificateTransformer.toView (ST-CUS07-005-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CheckAnswerBuilder {

  /**
   * @story US-CUS07-005  @contract none  @subtask ST-CUS07-005-BE-06
   * In plain words: builds the genuine answer
   * @dependencies PublicCertificateTransformer.toView (ST-CUS07-005-BE-04)
   */
  genuine(): void {
    // TODO: 1 Take first name, last initial, issue date, issuer, programme and serial; return only
    //       these through PublicCertificateTransformer.toView.
    // TODO: 2 The answer has the same fixed shape every time so that it carries nothing more
    //       (AC-SEC-CUS-24-08).
  }

  /**
   * @story US-CUS07-005  @contract none  @subtask ST-CUS07-005-BE-06
   * In plain words: builds the one not-found answer
   * @dependencies none
   */
  notFound(): void {
    // TODO: 1 Return one fixed body with the same text and size for an unknown serial, a badly formed
    //       one, a revoked one and a changed signed code (AC-SEC-CUS-24-04).
    // TODO: 2 Never include the serial the caller sent.
  }
}
