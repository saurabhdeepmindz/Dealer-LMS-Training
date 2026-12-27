/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/tests/rbac/certificate.rbac.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-002-BE-08
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS07-002-BE-08 | US-CUS07-002 | none | criteria AC-SEC-CUS-16-02
 * @class CertificateRbacEntries
 * In plain words: Entries of the certificate routes for the permission matrix test.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateRbacEntries {

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-08
   * In plain words: adds the routes to the permission matrix
   * @dependencies none
   */
  register(): void {
    // TODO: 1 Add API-CRT-01 to 03 with the certificate permission: allowed for the Customer role,
    //       refused for other roles and for no session; API-PUB-01 is listed as public.
    // TODO: 2 Each refusal gives the standard error and a security-log entry.
  }
}
