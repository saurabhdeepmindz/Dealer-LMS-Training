/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/coupon-state.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-005-BE-05
 * @story US-RWD01-005
 * @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)
 * @slice 5  @action new  @kind policy
 */

/**
 * Class RTM: ST-RWD01-005-BE-05 | US-RWD01-005 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponStatePolicy
 * @owasp A04 AC-SEC-RWD01-X-11
 * Control (A04): It is refused [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (customer reads own tier, coupons and credit status) in one small place, so that the services stay short. In short: StatusTransitionPolicy.assertAllowed(CouponTransitions, from, to): only Valid to Redeemed or Valid to Expired; Redeemed and Expired are final; any other move is refused and the state stays.
 * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponStatePolicy {

  /**
   * @story US-RWD01-005  @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)  @subtask ST-RWD01-005-BE-05
   * In plain words: take the stored state and the expiry date of the coupon and the current time from the shared clock.
   * @dependencies none
   */
  effectiveState(): void {
    // TODO: 1 Take the stored state and the expiry date of the coupon and the current time from the
    //       shared clock.
    // TODO: 2 Return Redeemed when stored Redeemed; Expired when stored Valid and the expiry is before
    //       now; otherwise Valid.
    // TODO: 3 Never write the result back from here: it is worked out on every read.
  }

  /**
   * @story US-RWD01-005  @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)  @subtask ST-RWD01-005-BE-05
   * In plain words: StatusTransitionPolicy.assertAllowed(CouponTransitions, from, to): only Valid to Redeemed or Valid to Expired; Redeemed and Expired are final; any other move is refused and the state stays.
   * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
   */
  assertMove(): void {
    // TODO: StatusTransitionPolicy.assertAllowed(CouponTransitions, from, to): only Valid to Redeemed
    //       or Valid to Expired; Redeemed and Expired are final; any other move is refused and the state
    //       stays.
  }
}
