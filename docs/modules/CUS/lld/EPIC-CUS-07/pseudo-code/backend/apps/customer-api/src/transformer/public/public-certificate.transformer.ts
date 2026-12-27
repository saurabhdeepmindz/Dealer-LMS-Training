/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/public/public-certificate.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-005-BE-04
 * @story US-CUS07-005
 * @contract none
 * @slice 5  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS07-005-BE-04 | US-CUS07-005 | none | criteria AC-SEC-CUS-24-02
 * @class PublicCertificateTransformer
 * @owasp A02 AC-SEC-CUS-24-02
 * Control (A02): A genuine certificate - when the public check answers : the body holds only valid, first name and last initial, issue date, issuer and programme; no mobile number, dealer, full name, customer ID or internal certificate ID. [Reuse ResponseMapper (LLD-EPIC-PLT-01)]
 * In plain words: Shapes the answer of the public check so that only the minimum leaves.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublicCertificateTransformer {

  /**
   * @story US-CUS07-005  @contract none  @subtask ST-CUS07-005-BE-04
   * In plain words: returns only the fields a stranger may see
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toView(): void {
    // TODO: 1 Genuine answer: first name and last initial, issue date, issuer, programme and serial;
    //       nothing else (ResponseMapper.map with this shape).
    // TODO: 2 No mobile number, dealer, full name, certificate id or signed code in the answer
    //       (AC-SEC-CUS-24-06).
  }
}
