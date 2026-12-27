/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/coupon-redeem.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-007-BE-03
 * @story US-RWD01-007
 * @contract TBD-RWD01-12 (TBD-Future)
 * @slice 7  @action new  @kind transformer
 */

/**
 * Class RTM: ST-RWD01-007-BE-03 | US-RWD01-007 | TBD-RWD01-12 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponRedeemTransformer
 * In plain words: Builds the answer of a redeem call.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponRedeemTransformer {

  /**
   * @story US-RWD01-007  @contract TBD-RWD01-12 (TBD-Future)  @subtask ST-RWD01-007-BE-03
   * In plain words: return result redeemed, the value to give, the redemption time and the dealer name; on a repeat with the same key return the first result unchanged.
   * @dependencies none
   */
  toBody(): void {
    // TODO: 1 Return result redeemed, the value to give, the redemption time and the dealer name; on a
    //       repeat with the same key return the first result unchanged.
    // TODO: 2 Never return the customer's phone number or the loyalty identifier.
  }
}
