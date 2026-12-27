/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/config/certificate.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-001-BE-15
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind config
 */

/**
 * Class RTM: ST-CUS07-001-BE-15 | US-CUS07-001 | none | criteria none of its own (platform controls apply)
 * @class CertificateConfig
 * In plain words: Holds the platform defaults of the certificate; the tenant's design wins.
 * @dependencies CertificateDesignReader (ST-CUS07-002-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateConfig {

  /**
   * @story US-CUS07-001  @contract none  @subtask ST-CUS07-001-BE-15
   * In plain words: lists the default certificate values
   * @dependencies CertificateDesignReader (ST-CUS07-002-BE-05)
   */
  defaults(): void {
    // TODO: 1 Serial format SR-<year>-<six digits> (suggested; not agreed, P-1), address validity 5
    //       minutes (P-10), public check limit 30 a minute from one address (P-10), check alert threshold
    //       (suggested).
    // TODO: 2 The tenant's name, wording, logo and design are read by CertificateDesignReader, not
    //       kept here.
  }
}
