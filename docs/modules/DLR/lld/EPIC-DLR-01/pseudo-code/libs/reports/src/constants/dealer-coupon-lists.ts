/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/constants/dealer-coupon-lists.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-002-BE-06
 * @story US-DLR01-002
 * @contract TBD-DLR01-02 (TBD-Future)
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-DLR01-002-BE-06 | US-DLR01-002 | TBD-DLR01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerCouponLists
 * In plain words: The sort and filter names the dealer coupon list accepts.
 * @dependencies SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerCouponLists {

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-06
   * In plain words: sort names: issuedAt, expiresAt, state, value; filter names: state, from, to (suggested list).
   * @dependencies SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  names(): void {
    // TODO: Sort names: issuedAt, expiresAt, state, value; filter names: state, from, to (suggested
    //       list).
    // TODO: Export them as the arrays SortFilterWhitelist checks against.
  }
}
