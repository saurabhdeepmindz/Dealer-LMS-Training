/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/adapters/certificate-store.adapter.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-07
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind service
 */
import type { CertificateStatusValue } from '../enums/certificate-status.enum.js';
import { CertificateNotFoundException } from '../errors/certificate-not-found.exception.js';
import type { CertificateTransitions } from '../policies/certificate-transitions.policy.js';
import type { CertificatePage, CertificateRepository, StatusCounts } from '../repositories/certificate/contract.js';
import type { Certificate } from '../models/certificate.model.js';

/** What the tenant administrator's register sees of a certificate: no signed code, no attempt, no design, no mobile number. */
export interface RegisterCertificate {
  readonly id: string;
  readonly serial: string;
  readonly holderName: string;
  readonly dealerName: string | null;
  readonly certificateName: string;
  readonly issuedOn: string;
  readonly status: CertificateStatusValue;
  readonly language: string;
}

const view = (c: Certificate): RegisterCertificate => ({
  id: c.id,
  serial: c.serial,
  holderName: c.holder_name,
  dealerName: c.dealer_name,
  certificateName: c.certificate_name,
  issuedOn: c.issued_on,
  status: c.status,
  language: c.language,
});

/**
 * Class RTM: ST-CUS07-001-BE-07 | US-CUS07-001 | none | criteria none of its own (platform controls apply)
 * @class CertificateStoreAdapter
 * In plain words: Implements the CertificateStorePort of the tenant results epic (LLD-EPIC-TEN-03: findPage, findOne, countByStatus, markRevoked) over CertificateRepository;
 * the register and revoke classes of that epic call it. The rows it gives hold no mobile number and no signed code. A revoke follows the table of allowed steps: only an
 * issued certificate can be revoked, and a certificate of another tenant is not found.
 * @dependencies BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) through the repository; StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) through CertificateTransitions; CertificateTransitions.table (ST-CUS07-001-BE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateStoreAdapter {
  constructor(
    private readonly certificates: CertificateRepository,
    private readonly transitions: CertificateTransitions,
  ) {}

  /** Lists the tenant's certificates a page at a time, newest first. */
  async findPage(tenantId: string, page: CertificatePage): Promise<RegisterCertificate[]> {
    return (await this.certificates.listForTenant(tenantId, page)).map(view);
  }

  /** Reads one certificate of the tenant; an id of another tenant is not found. */
  async findOne(tenantId: string, certificateId: string): Promise<RegisterCertificate | undefined> {
    const found = await this.certificates.findForRender(tenantId, certificateId);
    return found ? view(found) : undefined;
  }

  /** Counts the tenant's certificates for each status. */
  countByStatus(tenantId: string): Promise<StatusCounts> {
    return this.certificates.countByStatus(tenantId);
  }

  /** Marks one certificate revoked after the table of steps has allowed it (issued to revoked); not found for another tenant's id. */
  async markRevoked(tenantId: string, certificateId: string): Promise<RegisterCertificate> {
    const found = await this.certificates.findForRender(tenantId, certificateId);
    if (!found) throw new CertificateNotFoundException();
    this.transitions.assertAllowed(found.status, 'revoked');
    if ((await this.certificates.markRevoked(tenantId, certificateId)) !== 1) this.transitions.assertAllowed('revoked', 'revoked');
    const now = await this.certificates.findForRender(tenantId, certificateId);
    return view(now ?? found);
  }
}
