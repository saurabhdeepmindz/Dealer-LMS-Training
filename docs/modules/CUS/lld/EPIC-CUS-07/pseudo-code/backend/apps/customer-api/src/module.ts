/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/module.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-002-BE-10
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action extend  @kind service
 */

/**
 * Class RTM: ST-CUS07-002-BE-10 | US-CUS07-002 | none | criteria none of its own (platform controls apply)
 * @class CustomerApiModule
 * In plain words: Wires the customer API for the certificate routes.
 * @dependencies CertificatesModule (ST-CUS07-001-BE-16); CertificateController (ST-CUS07-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerApiModule {

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-10
   * In plain words: adds the certificates library to the customer API
   * @dependencies CertificatesModule (ST-CUS07-001-BE-16); CertificateController (ST-CUS07-002-BE-01)
   */
  imports(): void {
    // TODO: 1 Import CertificatesModule so that CertificateController (API-CRT-01 to 03) and the
    //       public check controller can use the services.
    // TODO: 2 Bind CertificateIssuerPort for EPIC-CUS-06 and CertificateStorePort for EPIC-TEN-03 to
    //       the classes of this epic; in tests bind stand-ins.
  }
}
