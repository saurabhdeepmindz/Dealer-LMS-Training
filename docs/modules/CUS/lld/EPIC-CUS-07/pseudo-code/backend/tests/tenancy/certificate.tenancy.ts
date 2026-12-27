/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/tests/tenancy/certificate.tenancy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-002-BE-09
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS07-002-BE-09 | US-CUS07-002 | none | criteria AC-SEC-CUS-07-X-06, AC-SEC-CUS-16-01
 * @class CertificateTenancyEntries
 * In plain words: Entries of the certificate data for the tenant-separation test.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateTenancyEntries {

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-09
   * In plain words: adds the certificate data to the tenant probe
   * @dependencies none
   */
  register(): void {
    // TODO: Add certificate, certificate_file and serial_counter: a caller of tenant B reads nothing
    //       of tenant A; a customer cannot read another customer's certificate; the public check of tenant A
    //       never answers for a serial of tenant B.
  }
}
