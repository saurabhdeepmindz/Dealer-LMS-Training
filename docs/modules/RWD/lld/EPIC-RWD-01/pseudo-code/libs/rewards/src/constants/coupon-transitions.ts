/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/constants/coupon-transitions.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-005-BE-06
 * @story US-RWD01-005
 * @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-RWD01-005-BE-06 | US-RWD01-005 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponTransitions
 * In plain words: The table of the allowed coupon state changes.
 * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponTransitions {
  // TODO: Named in the LLD: table: Valid to Redeemed or Expired; both final
  // TODO: Declare the table: Valid to Redeemed, Valid to Expired; Redeemed and Expired are final (no
  //       entry leaves them).
  // TODO: Pass it to StatusTransitionPolicy.assertAllowed; do not repeat the rule in a service.
}
