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

export interface CertificateResponse {
  readonly data: Record<string, unknown> & { readonly state: 'earned' | 'not_earned' };
}

const CERTIFICATE_FIELDS = ['id', 'serial', 'holderName', 'dealerName', 'certificateName', 'issuer', 'issuedOn', 'status', 'language', 'checkLink'] as const;
const DESIGN_FIELDS = ['wording', 'logo', 'designRef'] as const;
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
   * In plain words: the earned certificate with its design, or the not-yet-earned steps and what is missing.
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toView(view: CertificateView): CertificateResponse {
    if (typeof view !== 'object' || view === null) throw new Error('CertificateTransformer: the result is missing');
    if (view.state === 'not_earned') {
      if (!Array.isArray(view.steps) || !Array.isArray(view.missing)) throw new Error('CertificateTransformer: the not-yet-earned result is missing its steps');
      return { data: { state: 'not_earned', steps: view.steps.map((s) => ({ name: s.name, state: s.state })), missing: [...view.missing] } };
    }
    if (view.state !== 'earned') throw new Error('CertificateTransformer: the state is not known');
    const c = view.certificate as unknown as Record<string, unknown> | undefined;
    const d = view.design as unknown as Record<string, unknown> | undefined;
    if (!c || !d || !text(c.id) || !text(c.serial) || !text(c.holderName) || !text(c.certificateName) || !text(c.issuedOn) || !text(c.checkLink)) {
      throw new Error('CertificateTransformer: the certificate is missing a field');
    }
    return { data: { state: 'earned', certificate: this.mapper.map(c, CERTIFICATE_FIELDS), design: this.mapper.map(d, DESIGN_FIELDS) } };
  }
}
