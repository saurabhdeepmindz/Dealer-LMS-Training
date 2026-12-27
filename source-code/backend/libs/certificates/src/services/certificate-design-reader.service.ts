/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-design-reader.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-002-BE-05
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind service
 */
import type { TenantDesignPort } from '../ports/tenant-design.port.js';

/** The design of a certificate: plain text and a logo reference only. */
export interface CertificateDesign {
  readonly certificateName: string;
  readonly wording: string;
  readonly logo: string;
  readonly designRef: string;
  readonly issuer: string;
}

/** The placeholder values used until the tenant approves its design (open points P-4 and P-9): the name is Safety Ready certificate. */
export const DEFAULT_CERTIFICATE_DESIGN: CertificateDesign = Object.freeze({
  certificateName: 'Safety Ready certificate',
  wording: 'This certifies that the holder has completed the Safety Ready programme.',
  logo: '',
  designRef: 'default',
  issuer: 'Safety Ready programme',
});

const MAX = 300;
const plain = (v: unknown, fallback: string, allowEmpty = false): string => {
  if (typeof v !== 'string' || v.length > MAX) return fallback;
  return v.trim() === '' && !allowEmpty ? fallback : v;
};

/**
 * Class RTM: ST-CUS07-002-BE-05 | US-CUS07-002 | none | criteria none of its own (platform controls apply)
 * @class CertificateDesignReader
 * In plain words: Reads the tenant's certificate name, wording, logo and design through the settings door and gives plain text and a logo reference only (markup is made
 * safe where it is printed, not here). With nothing set it gives the placeholder wording and the name "Safety Ready certificate". It keeps nothing, so a change in the
 * tenant's settings is seen at the next read. One tenant is read, never another.
 * @dependencies none beyond the platform base (the tenant settings door, TenantDesignPort)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateDesignReader {
  constructor(private readonly settings: TenantDesignPort) {}

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-05
   * In plain words: reads the design values of one tenant; a value that is missing, not text or too long is replaced by the placeholder value.
   * @dependencies TenantSettingsReader (TenantDesignPort, stand-in InMemoryTenantDesign)
   */
  async read(tenantId: string): Promise<CertificateDesign> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('CertificateDesignReader.read: a tenant is needed');
    const set = (await this.settings.designFor(tenantId)) ?? {};
    const d = DEFAULT_CERTIFICATE_DESIGN;
    return {
      certificateName: plain(set.certificateName, d.certificateName),
      wording: plain(set.wording, d.wording),
      logo: plain(set.logo, d.logo, true),
      designRef: plain(set.designRef, d.designRef),
      issuer: plain(set.issuer, d.issuer),
    };
  }
}
