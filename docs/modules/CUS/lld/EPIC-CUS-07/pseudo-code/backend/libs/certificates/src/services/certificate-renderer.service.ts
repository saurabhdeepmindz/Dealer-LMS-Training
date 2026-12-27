/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-renderer.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-011-BE-03
 * @story US-CUS07-011
 * @contract none
 * @slice 11  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS07-011-BE-03 | US-CUS07-011 | none | criteria AC-SEC-CUS-07-X-07
 * @class CertificateRenderer
 * @owasp A03 AC-SEC-CUS-07-X-07
 * Control (A03): The tenant's logo or wording - when it is put on the PDF : markup in it is printed as text and nothing runs. [Reuse OutputEncoder (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: background job makes the certificate PDF and the share image once. In short: control Print the tenant's name, logo reference and wording as text only (no markup, no script) through PdfRenderPort; the PDF tool is chosen at dependency review.
 * @dependencies PdfRenderPort.render (ST-CUS07-011-BE-04); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateRenderer {

  /**
   * @story US-CUS07-011  @contract none  @subtask ST-CUS07-011-BE-03
   * In plain words: control Print the tenant's name, logo reference and wording as text only (no markup, no script) through PdfRenderPort; the PDF tool is chosen at dependency review.
   * @dependencies PdfRenderPort.render (ST-CUS07-011-BE-04)
   */
  renderPdf(): void {
    // TODO: control Print the tenant's name, logo reference and wording as text only (no markup, no
    //       script) through PdfRenderPort; the PDF tool is chosen at dependency review.
  }

  /**
   * @story US-CUS07-011  @contract none  @subtask ST-CUS07-011-BE-03
   * In plain words: makes the share picture
   * @dependencies OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
   */
  renderShareImage(): void {
    // TODO: 1 Draw the card (first name and last initial, serial, certificate name, QR code of the
    //       check link) as a picture through the render port; text as text only (OutputEncoder).
    // TODO: 2 No mobile number or dealer on the picture.
  }
}
