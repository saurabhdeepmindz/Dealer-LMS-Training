/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/coupon-scope.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-006-BE-05
 * @story US-RWD01-006
 * @contract TBD-RWD01-11 (TBD-Future)
 * @slice 6  @action new  @kind policy
 */

/**
 * Class RTM: ST-RWD01-006-BE-05 | US-RWD01-006 | TBD-RWD01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponScopePolicy
 * In plain words: Keeps one rule of the story (dealer staff check a coupon code and see why it is refused) in one small place, so that the services stay short. In short: A tenant coupon is redeemable at any dealer of the tenant until Q-002 is decided; a dealer coupon only at its dealer; reasons: valid, not genuine, expired, already used, not valid at ...
 * @dependencies CouponStatePolicy.effectiveState (ST-RWD01-005-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponScopePolicy {

  /**
   * @story US-RWD01-006  @contract TBD-RWD01-11 (TBD-Future)  @subtask ST-RWD01-006-BE-05
   * In plain words: A tenant coupon is redeemable at any dealer of the tenant until Q-002 is decided; a dealer coupon only at its dealer; reasons: valid, not genuine, expired, already used, not valid at ...
   * @dependencies CouponStatePolicy.effectiveState (ST-RWD01-005-BE-05)
   */
  firstReason(): void {
    // TODO: A tenant coupon is redeemable at any dealer of the tenant until Q-002 is decided; a dealer
    //       coupon only at its dealer; reasons: valid, not genuine, expired, already used, not valid at this
    //       dealer (P-3).
  }
}
