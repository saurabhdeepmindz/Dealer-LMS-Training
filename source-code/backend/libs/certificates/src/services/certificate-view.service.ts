/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-view.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-002-BE-03
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind service
 */
import type { CertificateRepository } from '../repositories/certificate/contract.js';
import type { CertificateFileRepository } from '../repositories/certificate-file/contract.js';
import type { CertificateStatusValue } from '../enums/certificate-status.enum.js';
import type { CertificateDesign } from './certificate-design-reader.service.js';
import type { CheckLinkService } from './check-link.service.js';
import type { NotEarnedBuilder, NotEarnedView } from './not-earned-builder.service.js';

export interface CertificateViewDeps {
  /** TenantContext: the tenant of the verified session. */
  readonly tenant: { requireTenant(): string };
  readonly certificates: Pick<CertificateRepository, 'findCurrent'>;
  readonly files: Pick<CertificateFileRepository, 'find'>;
  readonly design: { read(tenantId: string): Promise<CertificateDesign> };
  readonly links: Pick<CheckLinkService, 'build'>;
  readonly notEarned: Pick<NotEarnedBuilder, 'build'>;
  /** The public https address of the tenant's check page (from settings). */
  readonly publicAddress: string;
}

/** The certificate the customer sees; no mobile number and no attempt id. */
export interface EarnedCertificate {
  readonly id: string;
  readonly serial: string;
  readonly signedCode: string;
  readonly holderName: string;
  readonly dealerName: string | null;
  readonly certificateName: string;
  readonly issuer: string;
  readonly issuedOn: string;
  readonly status: CertificateStatusValue;
  readonly language: string;
  readonly checkLink: string;
  /** READY when the pdf can be asked for, PREPARING otherwise. */
  readonly pdfState: 'READY' | 'PREPARING';
}

export type CertificateView =
  | { readonly state: 'earned'; readonly certificate: EarnedCertificate; readonly design: { readonly wording: string; readonly logo: string; readonly designRef: string } }
  | NotEarnedView;

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS07-002-BE-03 | US-CUS07-002 | none | criteria AC-SEC-CUS-19-01, AC-SEC-CUS-07-X-06
 * @class CertificateViewService
 * @owasp A01 AC-SEC-CUS-07-X-06
 * @owasp A04 AC-SEC-CUS-19-01
 * Control (A01): A certificate of tenant A - when a signed-in customer of tenant B asks for its ID or serial number on a customer route : nothing is returned. [Reuse TenantContext (LLD-EPIC-PLT-01)]
 * Control (A04): A customer who has not earned the certificate - when they call any certificate route with a guessed or made-up certificate ID : no certificate is returned and none is created. [New]
 * In plain words: Does one job of the story: platform gives the customer's certificate or the not-yet-earned state. The tenant is the one of the verified session and the customer
 * is the one the guard gives; no certificate id or tenant from the call is read. A found certificate is shown with the tenant's current name, wording, logo and design
 * (so a change shows at once) and the check link; the serial and signed code are the issued ones. Nothing found gives the not-yet-earned state; nothing is created.
 * @dependencies CertificateRepository.findCurrent (ST-CUS07-001-BE-06); CertificateDesignReader.read (ST-CUS07-002-BE-05); CheckLinkService.build (ST-CUS07-002-BE-06); NotEarnedBuilder.build (ST-CUS07-002-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateViewService {
  constructor(private readonly deps: CertificateViewDeps) {}

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-03
   * In plain words: the signed-in customer's certificate or the not-yet-earned state.
   * @dependencies CertificateRepository.findCurrent (ST-CUS07-001-BE-06); CertificateDesignReader.read (ST-CUS07-002-BE-05); CheckLinkService.build (ST-CUS07-002-BE-06); NotEarnedBuilder.build (ST-CUS07-002-BE-04)
   */
  async current(input: { readonly customerId: string }): Promise<CertificateView> {
    const customerId = input?.customerId;
    if (!text(customerId)) throw new Error('CertificateViewService.current: a customer of the verified session is needed');
    const tenantId = this.deps.tenant.requireTenant();
    if (!text(tenantId)) throw new Error('CertificateViewService.current: a tenant of the verified session is needed');
    const found = await this.deps.certificates.findCurrent(tenantId, customerId);
    if (found === undefined) return this.deps.notEarned.build({ tenantId, customerId });
    const design = await this.deps.design.read(tenantId);
    const pdf = await this.deps.files.find(tenantId, found.id, 'pdf');
    return {
      state: 'earned',
      certificate: {
        id: found.id, serial: found.serial, signedCode: found.signed_code, holderName: found.holder_name, dealerName: found.dealer_name, certificateName: design.certificateName,
        issuer: found.issuer, issuedOn: found.issued_on, status: found.status, language: found.language,
        checkLink: this.deps.links.build({ publicAddress: this.deps.publicAddress, serial: found.serial }), pdfState: pdf?.state === 'ready' ? 'READY' : 'PREPARING',
      },
      design: { wording: design.wording, logo: design.logo, designRef: design.designRef },
    };
  }
}
