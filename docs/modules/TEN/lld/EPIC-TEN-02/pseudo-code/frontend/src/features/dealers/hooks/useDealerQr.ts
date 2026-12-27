/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/hooks/useDealerQr.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-010-FE-06
 * @story US-TEN02-010
 * @contract none
 * @slice 10  @action new  @kind hook  @phase 2 (phase 2: administration screen)
 * @hf HF-TEN-35-dealers-and-qr-codes.html  (states: add-dealer, qr-code)
 */

/**
 * Class RTM: ST-TEN02-010-FE-06 | US-TEN02-010 | none | criteria none of its own (platform controls apply)
 * @class useDealerQr
 * In plain words: Query for the QR code of a dealer (API-NET-06).
 * @dependencies DealersService.readQr (ST-TEN02-009-FE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useDealerQr(): unknown {

  /**
   * @story US-TEN02-010  @contract none  @subtask ST-TEN02-010-FE-06
   * In plain words: reads name, address and picture
   * @dependencies DealersService.readQr (ST-TEN02-009-FE-11)
   */
  function query(): void {
    // TODO: 1 Call DealersService.readQr with the dealer id; keep the answer only while the panel is
    //       open.
    // TODO: 2 The token is in the address; do not write it to local storage or a log.
  }
}
