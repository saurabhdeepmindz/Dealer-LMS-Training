/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/CertificateSteps/CertificateSteps.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-009-FE-03
 * @story US-CUS07-009
 * @contract none
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-19-certificate-not-yet-earned.html  (states: main)
 */

/**
 * Class RTM: ST-CUS07-009-FE-03 | US-CUS07-009 | none | criteria none of its own (platform controls apply)
 * @class CertificateSteps
 * In plain words: The three steps before the certificate.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function CertificateSteps(): unknown {

  /**
   * @story US-CUS07-009  @contract none  @subtask ST-CUS07-009-FE-03
   * In plain words: the three steps before the certificate
   * @dependencies none
   */
  function render(): void {
    // TODO: 1 Show the steps from the API: 1 Awareness and Education, 2 Assessment (the quiz, with the
    //       pass mark), 3 Your certificate; each with its real state (done, not finished, not taken, not
    //       passed yet, opens when you pass).
    // TODO: 2 The step states come from the server, never from the device.
  }
}
