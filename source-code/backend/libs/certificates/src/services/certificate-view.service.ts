/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-view.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-002-BE-03
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS07-002-BE-03 | US-CUS07-002 | none | criteria AC-SEC-CUS-19-01, AC-SEC-CUS-07-X-06
 * @class CertificateViewService
 * @owasp A01 AC-SEC-CUS-07-X-06
 * @owasp A04 AC-SEC-CUS-19-01
 * Control (A01): A certificate of tenant A - when a signed-in customer of tenant B asks for its ID or serial number on a customer route : nothing is returned. [Reuse TenantContext (LLD-EPIC-PLT-01)]
 * Control (A04): A customer who has not earned the certificate - when they call any certificate route with a guessed or made-up certificate ID : no certificate is returned and none is created. [New]
 * In plain words: Does one job of the story: platform gives the customer's certificate or the not-yet-earned state. In short: CertificateRepository.findCurrent through BaseModel.forTenant and the session's customer (control: a certificate of another tenant or customer is never returned).
 * @dependencies CertificateRepository.findCurrent (ST-CUS07-001-BE-06); CertificateDesignReader.read (ST-CUS07-002-BE-05); CheckLinkService.build (ST-CUS07-002-BE-06); NotEarnedBuilder.build (ST-CUS07-002-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateViewService {

  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-03
   * In plain words: CertificateRepository.findCurrent through BaseModel.forTenant and the session's customer (control: a certificate of another tenant or customer is never returned).
   * @dependencies CertificateRepository.findCurrent (ST-CUS07-001-BE-06); CertificateDesignReader.read (ST-CUS07-002-BE-05); CheckLinkService.build (ST-CUS07-002-BE-06); NotEarnedBuilder.build (ST-CUS07-002-BE-04)
   */
  current(): void {
    // TODO: 1 CertificateRepository.findCurrent through BaseModel.forTenant and the session's customer
    //       (control: a certificate of another tenant or customer is never returned).
    // TODO: 2 Found: add the tenant's wording, logo and design through CertificateDesignReader.read,
    //       the customer's name and language, and CheckLinkService.build.
    // TODO: 3 Not found: NotEarnedBuilder.build; no certificate is created and no id the caller sends
    //       is read (control).
  }
}
