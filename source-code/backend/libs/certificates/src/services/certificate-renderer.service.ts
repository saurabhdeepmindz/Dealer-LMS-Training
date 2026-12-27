/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-renderer.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-011-BE-03
 * @story US-CUS07-011
 * @contract none
 * @slice 11  @action new  @kind service
 */
import type { PdfRenderInput, PdfRenderOutput, PdfRenderPort, RenderKind } from '../ports/pdf-render.port.js';
import { isRenderOutput } from '../ports/pdf-render.port.js';
import type { Certificate } from '../models/certificate.model.js';
import type { CertificateDesign } from './certificate-design-reader.service.js';
import type { CheckLinkService } from './check-link.service.js';
import { shortName } from './share.service.js';

const MAX_TEXT = 500;
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

/** Plain text only: control characters are dropped and the length is limited; markup characters stay as they are, because the maker prints every field as text. */
const plain = (v: string): string => v.replace(CONTROL, '').slice(0, MAX_TEXT);

/**
 * Class RTM: ST-CUS07-011-BE-03 | US-CUS07-011 | none | criteria AC-SEC-CUS-07-X-07
 * @class CertificateRenderer
 * @owasp A03 AC-SEC-CUS-07-X-07
 * Control (A03): The tenant's logo or wording - when it is put on the PDF : markup in it is printed as text and nothing runs. [Reuse OutputEncoder (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: background job makes the certificate PDF and the share image once. It gives PdfRenderPort the fields as plain text (control
 * characters dropped, length limited, markup kept as text because the maker prints text only; the encoder of the platform is a front-end class, so the text-only rule is the
 * port's contract) and refuses an answer that is not a real file of the right type. The PDF has the holder, dealer, serial, date, name, wording and logo reference in the
 * customer's language; the share picture has only the first name and last initial, the serial, the certificate name and the check link (the QR code is drawn from it).
 * The PDF tool is chosen at dependency review.
 * @dependencies PdfRenderPort.render (ST-CUS07-011-BE-04); CheckLinkService.build (ST-CUS07-002-BE-06); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateRenderer {
  constructor(
    private readonly port: PdfRenderPort,
    private readonly links: Pick<CheckLinkService, 'build'>,
    private readonly publicAddress: string,
  ) {}

  /**
   * @story US-CUS07-011  @contract none  @subtask ST-CUS07-011-BE-03
   * In plain words: makes the landscape A4 PDF of the certificate in the customer's language; every field is printed as text only.
   * @dependencies PdfRenderPort.render (ST-CUS07-011-BE-04)
   */
  async renderPdf(certificate: Certificate, design: CertificateDesign): Promise<PdfRenderOutput> {
    const fields: Record<string, string> = {
      holderName: plain(certificate.holder_name), dealerName: plain(certificate.dealer_name ?? ''), serial: plain(certificate.serial), issuedOn: plain(certificate.issued_on),
      certificateName: plain(design.certificateName), wording: plain(design.wording), logo: plain(design.logo), designRef: plain(design.designRef), issuer: plain(design.issuer),
      checkLink: this.links.build({ publicAddress: this.publicAddress, serial: certificate.serial }),
    };
    return this.make({ kind: 'pdf', language: certificate.language, fields });
  }

  /**
   * @story US-CUS07-011  @contract none  @subtask ST-CUS07-011-BE-03
   * In plain words: makes the share picture: first name and last initial, serial, certificate name and the check link (the QR code is drawn from it); no mobile number or dealer.
   * @dependencies PdfRenderPort.render (ST-CUS07-011-BE-04)
   */
  async renderShareImage(certificate: Certificate, design: CertificateDesign): Promise<PdfRenderOutput> {
    const fields: Record<string, string> = {
      holderName: plain(shortName(certificate.holder_name)), serial: plain(certificate.serial), certificateName: plain(design.certificateName),
      checkLink: this.links.build({ publicAddress: this.publicAddress, serial: certificate.serial }),
    };
    return this.make({ kind: 'share_image', language: certificate.language, fields });
  }

  private async make(input: PdfRenderInput): Promise<PdfRenderOutput> {
    const out = await this.port.render(input);
    if (!isRenderOutput(out, input.kind as RenderKind)) throw new Error('CertificateRenderer: the maker did not give a real file of the right type');
    return out;
  }
}
