/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/constants/addressMap.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-008-FE-02
 * @story US-TEN03-008
 * @contract none
 * @slice 8  @action extend  @kind lib  @phase 2 (phase 2: administration screen)
 * @hf HF-TEN-26-dashboard-programme-progress.html  (states: main, no-data-yet, loading)
 */

/**
 * Class RTM: ST-TEN03-008-FE-02 | US-TEN03-008 | none | criteria none of its own (platform controls apply)
 * @class AddressMap
 * In plain words: Console addresses (phase 2).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AddressMap {

  /**
   * @story US-TEN03-008  @contract none  @subtask ST-TEN03-008-FE-02
   * In plain words: gives the address of the dashboard
   * @dependencies none
   */
  results(): void {
    // TODO: Return /results; every link to the page is built from this value.
  }

  /**
   * @story US-TEN03-008  @contract none  @subtask ST-TEN03-008-FE-02
   * In plain words: gives the address of the customers page
   * @dependencies none
   */
  resultsCustomers(): void {
    // TODO: Return /results/customers.
  }

  /**
   * @story US-TEN03-008  @contract none  @subtask ST-TEN03-008-FE-02
   * In plain words: gives the address of the certificates page
   * @dependencies none
   */
  resultsCertificates(): void {
    // TODO: Return /results/certificates.
  }
}
