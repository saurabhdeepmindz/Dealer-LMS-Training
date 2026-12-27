/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/hooks/usePdfAddress.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-007-FE-04
 * @story US-CUS07-007
 * @contract none
 * @slice 7  @action new  @kind hook
 * @hf HF-CUS-17-certificate-full-view.html  (states: main, preparing-the-pdf, download-failed)
 */

/**
 * Class RTM: ST-CUS07-007-FE-04 | US-CUS07-007 | none | criteria AC-SEC-CUS-17-04
 * @class usePdfAddress
 * In plain words: Asks for the signed PDF address (API-CRT-02).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function usePdfAddress(): unknown {

  /**
   * @story US-CUS07-007  @contract none  @subtask ST-CUS07-007-FE-04
   * In plain words: asks for the address
   * @dependencies none
   */
  function query(): void {
    // TODO: Call certificateService.pdfAddress with the certificate id when the customer taps
    //       Download; do not cache the address (it lasts 5 minutes).
  }
}
