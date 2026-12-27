/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/hooks/useDealers.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-009-FE-09
 * @story US-TEN02-009
 * @contract none
 * @slice 9  @action new  @kind hook  @phase 2 (phase 2: administration screen)
 * @hf HF-TEN-35-dealers-and-qr-codes.html  (states: main, no-dealer-found, add-dealer, qr-code, inactive-dealer-scanned-by-a-customer)
 */

/**
 * Class RTM: ST-TEN02-009-FE-09 | US-TEN02-009 | none | criteria none of its own (platform controls apply)
 * @class useDealers
 * In plain words: Query for the dealer list (API-NET-01).
 * @dependencies DealersService.list (ST-TEN02-009-FE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useDealers(): unknown {

  /**
   * @story US-TEN02-009  @contract none  @subtask ST-TEN02-009-FE-09
   * In plain words: reads the page of dealers
   * @dependencies DealersService.list (ST-TEN02-009-FE-11)
   */
  function query(): void {
    // TODO: 1 Call DealersService.list with the filters from the address; key = dealers plus the
    //       filters.
    // TODO: 2 Return rows, counts and the cursor for the footer; the page does no counting.
  }
}
