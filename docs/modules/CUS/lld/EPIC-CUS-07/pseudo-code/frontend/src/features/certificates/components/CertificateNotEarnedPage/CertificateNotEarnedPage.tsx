/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/CertificateNotEarnedPage/CertificateNotEarnedPage.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-009-FE-02
 * @story US-CUS07-009
 * @contract none
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-19-certificate-not-yet-earned.html  (states: main)
 */

/**
 * Class RTM: ST-CUS07-009-FE-02 | US-CUS07-009 | none | criteria none of its own (platform controls apply)
 * @class CertificateNotEarnedPage
 * In plain words: The certificate not yet earned (CUS-19): state main.
 * @dependencies CertificateSteps (ST-CUS07-009-FE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function CertificateNotEarnedPage(): unknown {

  /**
   * @story US-CUS07-009  @contract none  @subtask ST-CUS07-009-FE-02
   * In plain words: the certificate not yet earned (cus-19): state main
   * @dependencies CertificateSteps (ST-CUS07-009-FE-03)
   */
  function render(): void {
    // TODO: 1 Read the state with useCertificate and the progress with the progress hook of
    //       LLD-EPIC-CUS-02; show the title Your certificate is waiting and the assistant line.
    // TODO: 2 Draw CertificateSteps; the main button reads Go to the quiz when the quiz is not taken,
    //       Continue learning when the stages are not finished.
  }
}
