/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/certificate.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-002-BE-02
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import type { CertificateView } from '@libs/certificates';

/** The answer of API-CRT-01 as the contract check TC-CUS07-002-C01 names it (a suggested shape). */
export interface CertificateResponse {
  readonly data: Record<string, unknown> & { readonly state: 'ISSUED' | 'NOT_EARNED' };
}

const CERTIFICATE_FIELDS = ['certificateId', 'certificateName', 'holderName', 'issuedOn', 'serial', 'issuer', 'programme', 'logo', 'dealerName', 'language', 'checkLink', 'pdfState'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS07-002-BE-02 | US-CUS07-002 | none | criteria AC-SEC-CUS-16-03
 * @class CertificateTransformer
 * @owasp A02 AC-SEC-CUS-16-03
 * Control (A02): The certificate response - when it is read : it holds the customer's name and certificate data but never the mobile number, and it is sent with the no-store setting. [Reuse ResponseMapper and NoStoreInterceptor (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-CRT-01 and sends back only the fields of the contract, so that no secret or personal data leaves the server. Each shape is rebuilt
 * field by field and passes through ResponseMapper.map; the signed code, the attempt and the tenant are never part of it; a result not shaped as expected is refused.
 * dealerName is for the certificate and the PDF only. The route carries the no-store mark.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-02
   * In plain words: state ISSUED with the certificate fields of the contract (the programme name and the logo come from the tenant design; the wording is for the PDF only), or NOT_EARNED with the three stages and the state of each.
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toView(view: CertificateView): CertificateResponse {
    if (typeof view !== 'object' || view === null) throw new Error('CertificateTransformer: the result is missing');
    if (view.state === 'not_earned') {
      if (!Array.isArray(view.steps) || !Array.isArray(view.missing)) throw new Error('CertificateTransformer: the not-yet-earned result is missing its steps');
      return { data: { state: 'NOT_EARNED', missing: view.steps.map((s) => ({ stage: s.name, state: s.state })) } };
    }
    if (view.state !== 'earned') throw new Error('CertificateTransformer: the state is not known');
    const c = view.certificate as unknown as Record<string, unknown> | undefined;
    const d = view.design as unknown as Record<string, unknown> | undefined;
    if (!c || !d || !text(c.id) || !text(c.serial) || !text(c.holderName) || !text(c.certificateName) || !text(c.issuedOn) || !text(c.checkLink) || !['READY', 'PREPARING'].includes(c.pdfState as string)) {
      throw new Error('CertificateTransformer: the certificate is missing a field');
    }
    const flat = { ...c, certificateId: c.id, programme: c.certificateName, logo: d.logo };
    return { data: { state: 'ISSUED', certificate: this.mapper.map(flat, CERTIFICATE_FIELDS) } };
  }
}
