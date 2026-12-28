/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/certificate-issuer.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-10
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/** The certificate as the result screen needs it: its id and its serial. */
export interface IssuedCertificate {
  readonly certificateId: string;
  readonly serial: string;
}

/**
 * Class RTM: ST-CUS06-005-BE-10 | US-CUS06-005 | none | criteria none of its own (platform controls apply)
 * @class CertificateIssuerPort
 * In plain words: The door to the certificate epic. The submit step calls issueIfEligible inside its own transaction; the result step reads the current certificate through currentFor. The app module binds the real service; this library never imports the certificate library.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface CertificateIssuerPort {
  /** Issues the certificate when the customer is eligible; says nothing (undefined) when not. */
  issueIfEligible(tenantId: string, customerId: string): Promise<IssuedCertificate | undefined>;

  /** The certificate of the customer now, or null when there is none. */
  currentFor(tenantId: string, customerId: string): Promise<IssuedCertificate | null>;
}

export const CERTIFICATE_ISSUER_METHODS = ['issueIfEligible', 'currentFor'] as const;

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

export const isIssuedCertificate = (v: unknown): v is IssuedCertificate => typeof v === 'object' && v !== null && text((v as IssuedCertificate).certificateId) && text((v as IssuedCertificate).serial);

export const isCertificateIssuerPort = (v: unknown): v is CertificateIssuerPort => typeof v === 'object' && v !== null && CERTIFICATE_ISSUER_METHODS.every((m) => typeof (v as Record<string, unknown>)[m] === 'function');
