/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/customer-api/src/transformer/customer-coupon.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-005-BE-03
 * @story US-RWD01-005
 * @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)
 * @slice 5  @action new  @kind transformer
 */

/**
 * Class RTM: ST-RWD01-005-BE-03 | US-RWD01-005 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CustomerCouponTransformer
 * In plain words: Builds the customer's reward answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerCouponTransformer {

  /**
   * @story US-RWD01-005  @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)  @subtask ST-RWD01-005-BE-03
   * In plain words: return tier, value, validityDays (copied at earning), creditStatus (on its way, done, failed) and the coupons: name, value, state, expiresAt and code.
   * @dependencies none
   */
  toBody(): void {
    // TODO: 1 Return tier, value, validityDays (copied at earning), creditStatus (on its way, done,
    //       failed) and the coupons: name, value, state, expiresAt and code.
    // TODO: 2 The state is the effective state (Expired when the date has passed); the loyalty
    //       identifier, phone number and dealer staff names are never returned.
  }
}
