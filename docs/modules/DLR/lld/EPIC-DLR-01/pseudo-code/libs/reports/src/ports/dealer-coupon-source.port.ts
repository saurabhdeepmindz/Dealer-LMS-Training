/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/dealer-coupon-source.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-002-BE-07
 * @story US-DLR01-002
 * @contract TBD-DLR01-02, TBD-DLR01-03 (TBD-Future)
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-DLR01-002-BE-07 | US-DLR01-002 | TBD-DLR01-02, TBD-DLR01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerCouponSourcePort
 * In plain words: A named door to the coupon records of the rewards epic.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface DealerCouponSourcePort {

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02, TBD-DLR01-03 (TBD-Future)  @subtask ST-DLR01-002-BE-07
   * In plain words: input: tenant, dealer, filter and page. Answer: rows of coupon name, customer first name, value, state, expiry and owner; implemented on CouponRepository.listForDealer of EPIC-RWD-01.
   * @dependencies none
   */
  // TODO: 1 Input: tenant, dealer, filter and page. Answer: rows of coupon name, customer first name,
  //       value, state, expiry and owner; implemented on CouponRepository.listForDealer of EPIC-RWD-01.
  // TODO: 2 Reads only; this epic writes nothing to the rewards records.
  listForDealer(): unknown;

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02, TBD-DLR01-03 (TBD-Future)  @subtask ST-DLR01-002-BE-07
   * In plain words: input: coupon ids. Answer: for each redeemed coupon the redemption time, the dealer and the staff member; nothing for the others.
   * @dependencies none
   */
  // TODO: Input: coupon ids. Answer: for each redeemed coupon the redemption time, the dealer and the
  //       staff member; nothing for the others.
  redemptionOf(): unknown;
}
