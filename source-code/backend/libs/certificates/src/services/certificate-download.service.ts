/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-download.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-003-BE-04
 * @story US-CUS07-003
 * @contract none
 * @slice 3  @action new  @kind service
 */
import type { CertificateRepository } from '../repositories/certificate/contract.js';
import type { CertificateFileRepository } from '../repositories/certificate-file/contract.js';
import type { FileAddressPort, FileBytesPort } from '../ports/file-address.port.js';
import { CertificateNotFoundException } from '../errors/certificate-not-found.exception.js';
import { CertificateFileException } from '../errors/certificate-file.exception.js';

export interface CertificateDownloadDeps {
  /** TenantContext: the tenant of the verified session. */
  readonly tenant: { requireTenant(): string };
  readonly certificates: Pick<CertificateRepository, 'findOwned'>;
  readonly files: Pick<CertificateFileRepository, 'find'>;
  readonly addresses: FileAddressPort;
  readonly bytes: FileBytesPort;
  /** ChecksumGuard: throws when the bytes do not fit the stored checksum. */
  readonly checksum: { verify(bytes: Uint8Array, stored: string): void };
  /** AuditWriter.record. */
  readonly audit: { record(event: { kind: 'action'; what: string; result: 'applied'; actorId: string; tenantId: string }): Promise<unknown> };
  /** CertificateConfig.defaults: the seconds an address is valid (300). */
  readonly settings: { readonly addressSeconds: number };
  readonly now: () => Date;
}

/** The answer: an address, or the sign that the file is still being made. */
export type DownloadAnswer =
  | { readonly state: 'ready'; readonly address: string; readonly expiresAt: string; readonly expiresInSeconds: number }
  | { readonly state: 'preparing' };

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS07-003-BE-04 | US-CUS07-003 | none | criteria AC-SEC-CUS-17-01, AC-SEC-CUS-17-02, AC-SEC-CUS-17-03, AC-SEC-CUS-17-05, AC-SEC-CUS-07-X-06
 * @class CertificateDownloadService
 * @owasp A01 AC-SEC-CUS-17-01
 * @owasp A03 AC-SEC-CUS-17-02
 * @owasp A08 AC-SEC-CUS-17-03
 * @owasp A09 AC-SEC-CUS-17-05
 * Control (A01): A signed-in customer - when they request the PDF address (API-CRT-02) of a certificate that is not theirs : no address is returned and the standard not-found error is shown. [Reuse BaseModel (LLD-EPIC-PLT-01)]
 * Control (A03): A PDF address was returned - when it is opened after 5 minutes : it is refused; an address made for one customer does not open another customer's file. [New: the address comes from FileAddressPort (LLD-EPIC-CUS-06, section 3.6); the platform register has no class for it]
 * Control (A08): A stored certificate file whose content was changed - when it is read : the checksum fails and the file is refused. [Reuse ChecksumGuard (LLD-EPIC-PLT-01)]
 * Control (A09): A download - when it succeeds : an audit entry with who, what and when is written. [Reuse AuditWriter (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform gives a signed, time-limited address of the certificate PDF. The certificate is found only for the customer of the session
 * inside the tenant of the session (another customer's, another tenant's or a made-up id gives the standard not-found error and no address). A file that is not ready gives the
 * preparing state and makes nothing; a failed file or one that cannot be read gives CertificateFileException; a ready file is read and its checksum checked (a changed file is
 * refused) before FileAddressPort makes an address valid for the configured seconds and for this customer only. A success writes an audit entry (no mobile number).
 * @dependencies CertificateRepository.findOwned (ST-CUS07-001-BE-06); CertificateFileRepository.find (ST-CUS07-001-BE-08); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); FileAddressPort.addressFor (other epic or framework; the stand-in); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateDownloadService {
  constructor(private readonly deps: CertificateDownloadDeps) {}

  /**
   * @story US-CUS07-003  @contract none  @subtask ST-CUS07-003-BE-04
   * In plain words: the signed 5-minute address of the customer's own certificate PDF, or the preparing state.
   * @dependencies CertificateRepository.findOwned (ST-CUS07-001-BE-06); CertificateFileRepository.find (ST-CUS07-001-BE-08); ChecksumGuard.verify (ST-PLT01-004-BE-05); FileAddressPort.addressFor; AuditWriter.record (ST-PLT01-012-BE-01)
   */
  async addressFor(input: { readonly customerId: string; readonly certificateId: string }): Promise<DownloadAnswer> {
    const { customerId, certificateId } = input ?? ({} as { customerId: string; certificateId: string });
    if (!text(customerId) || !text(certificateId)) throw new Error('CertificateDownloadService.addressFor: a customer of the session and a certificate id are needed');
    const d = this.deps;
    const tenantId = d.tenant.requireTenant();
    if (!text(tenantId)) throw new Error('CertificateDownloadService.addressFor: a tenant of the verified session is needed');
    const cert = await d.certificates.findOwned(tenantId, customerId, certificateId);
    if (cert === undefined) throw new CertificateNotFoundException();
    const file = await d.files.find(tenantId, cert.id, 'pdf');
    if (file === undefined || file.state === 'pending') return { state: 'preparing' };
    if (file.state !== 'ready' || !text(file.file_ref) || !text(file.checksum)) throw new CertificateFileException();
    await this.check(file.file_ref, file.checksum);
    const address = await d.addresses.addressFor(file.file_ref, customerId, d.settings.addressSeconds);
    await d.audit.record({ kind: 'action', what: 'certificate.download', result: 'applied', actorId: customerId, tenantId });
    return { state: 'ready', address, expiresInSeconds: d.settings.addressSeconds, expiresAt: new Date(d.now().getTime() + d.settings.addressSeconds * 1000).toISOString() };
  }

  private async check(fileRef: string, checksum: string): Promise<void> {
    try {
      this.deps.checksum.verify(await this.deps.bytes.read(fileRef), checksum);
    } catch (error) {
      throw new CertificateFileException(error);
    }
  }
}
