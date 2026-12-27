/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/share.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-004-BE-03
 * @story US-CUS07-004
 * @contract none
 * @slice 4  @action new  @kind service
 */
import type { CertificateRepository } from '../repositories/certificate/contract.js';
import type { CertificateFileRepository } from '../repositories/certificate-file/contract.js';
import type { FileAddressPort } from '../ports/file-address.port.js';
import type { CheckLinkService } from './check-link.service.js';
import { CertificateNotFoundException } from '../errors/certificate-not-found.exception.js';

export interface ShareDeps {
  /** TenantContext: the tenant of the verified session. */
  readonly tenant: { requireTenant(): string };
  readonly certificates: Pick<CertificateRepository, 'findOwned'>;
  readonly files: Pick<CertificateFileRepository, 'find'>;
  readonly addresses: FileAddressPort;
  readonly links: Pick<CheckLinkService, 'build'>;
  readonly publicAddress: string;
  /** AuditWriter.record. */
  readonly audit: { record(event: { kind: 'action'; what: string; result: 'applied'; actorId: string; tenantId: string }): Promise<unknown> };
  readonly settings: { readonly addressSeconds: number };
}

/** What the customer may share. */
export interface ShareData {
  readonly text: string;
  readonly pictureAddress?: string;
  readonly checkLink: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/** First name and last initial only ("Asha Kumari Rao" gives "Asha R."); a one-word name stays as it is. */
export const shortName = (full: string): string => {
  const parts = full.trim().split(/\s+/);
  const last = parts.length > 1 ? parts[parts.length - 1]! : '';
  return last ? `${parts[0]} ${[...last][0]!.toUpperCase()}.` : parts[0]!;
};

/**
 * Class RTM: ST-CUS07-004-BE-03 | US-CUS07-004 | none | criteria AC-SEC-CUS-18-01, AC-SEC-CUS-18-02
 * @class ShareService
 * @owasp A01 AC-SEC-CUS-18-01
 * @owasp A02 AC-SEC-CUS-18-02
 * Control (A01): A signed-in customer - when they call share (API-CRT-03) with another customer's certificate ID : nothing is returned and the standard not-found error is shown. [Reuse BaseModel (LLD-EPIC-PLT-01)]
 * Control (A02): The share text, picture and link - when they are read : they hold only the first name and last initial, the serial number, the certificate name and the check link; no mobile number, dealer or session value is in them. [New]
 * In plain words: Does one job of the story: platform gives the share text, picture and public check link. The certificate is found only for the customer and tenant of the
 * session (another's gives the standard not-found error). The text is built from the first name, the last initial, the serial, the certificate name and the check link only.
 * The picture address comes from FileAddressPort when the share image is ready; until then it is left out. An audit entry is written (no mobile number). No outside service is
 * called; the phone's own share sheet sends.
 * @dependencies CertificateRepository.findOwned (ST-CUS07-001-BE-06); CheckLinkService.build (ST-CUS07-002-BE-06); CertificateFileRepository.find (ST-CUS07-001-BE-08); FileAddressPort.addressFor (other epic or framework; the stand-in); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShareService {
  constructor(private readonly deps: ShareDeps) {}

  /**
   * @story US-CUS07-004  @contract none  @subtask ST-CUS07-004-BE-03
   * In plain words: the share text, the picture address (when ready) and the check link of the customer's own certificate; another's gives the standard not-found error.
   * @dependencies CertificateRepository.findOwned (ST-CUS07-001-BE-06); CheckLinkService.build (ST-CUS07-002-BE-06); CertificateFileRepository.find (ST-CUS07-001-BE-08); FileAddressPort.addressFor; AuditWriter.record (ST-PLT01-012-BE-01)
   */
  async build(input: { readonly customerId: string; readonly certificateId: string }): Promise<ShareData> {
    const { customerId, certificateId } = input ?? ({} as { customerId: string; certificateId: string });
    if (!text(customerId) || !text(certificateId)) throw new Error('ShareService.build: a customer of the session and a certificate id are needed');
    const d = this.deps;
    const tenantId = d.tenant.requireTenant();
    if (!text(tenantId)) throw new Error('ShareService.build: a tenant of the verified session is needed');
    const cert = await d.certificates.findOwned(tenantId, customerId, certificateId);
    if (cert === undefined) throw new CertificateNotFoundException();
    const checkLink = d.links.build({ publicAddress: d.publicAddress, serial: cert.serial });
    const body = `${shortName(cert.holder_name)} earned the ${cert.certificate_name} (${cert.serial}). Check it here: ${checkLink}`;
    const image = await d.files.find(tenantId, cert.id, 'share_image');
    const pictureAddress = image?.state === 'ready' && text(image.file_ref) ? await d.addresses.addressFor(image.file_ref, customerId, d.settings.addressSeconds) : undefined;
    await d.audit.record({ kind: 'action', what: 'certificate.share', result: 'applied', actorId: customerId, tenantId });
    return pictureAddress === undefined ? { text: body, checkLink } : { text: body, pictureAddress, checkLink };
  }
}
