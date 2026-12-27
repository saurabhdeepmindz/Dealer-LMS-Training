/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/customer-api/src/controllers/rewards/customer-rewards.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-005-BE-01
 * @story US-RWD01-005
 * @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)
 * @slice 5  @action new  @kind controller
 */

/**
 * Class RTM: ST-RWD01-005-BE-01 | US-RWD01-005 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CustomerRewardsController
 * In plain words: Thin door for the customer's own rewards (tier, coupons, credit status).
 * @dependencies RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); CouponQueryService.ownRewards (ST-RWD01-005-BE-04); CustomerCouponTransformer (ST-RWD01-005-BE-03); CouponListQueryDto (ST-RWD01-005-BE-02); CouponQueryService.ownCoupons (ST-RWD01-005-BE-04); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerRewardsController {

  /**
   * @story US-RWD01-005  @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)  @subtask ST-RWD01-005-BE-01
   * In plain words: route needs the customer session (RouteGuard); the customer id comes from the session; any id in the query or body is ignored.
   * @dependencies RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); CouponQueryService.ownRewards (ST-RWD01-005-BE-04); CustomerCouponTransformer (ST-RWD01-005-BE-03)
   */
  get(): void {
    // TODO: 1 Route needs the customer session (RouteGuard); the customer id comes from the session;
    //       any id in the query or body is ignored.
    // TODO: 2 Call CouponQueryService.ownRewards and return the tier, its value and validity at the
    //       time of earning and the credit status through CustomerCouponTransformer.
  }

  /**
   * @story US-RWD01-005  @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)  @subtask ST-RWD01-005-BE-01
   * In plain words: validate the query with CouponListQueryDto (state filter, sort, page).
   * @dependencies CouponListQueryDto (ST-RWD01-005-BE-02); CouponQueryService.ownCoupons (ST-RWD01-005-BE-04); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); CustomerCouponTransformer (ST-RWD01-005-BE-03)
   */
  listCoupons(): void {
    // TODO: 1 Validate the query with CouponListQueryDto (state filter, sort, page).
    // TODO: 2 Call CouponQueryService.ownCoupons with the customer from the session;
    //       RequestLimitsPolicy.assertWithin limits the page size.
    // TODO: 3 Return name, value, state, expiry and code of each coupon through
    //       CustomerCouponTransformer; a coupon of another customer is never in the list.
  }
}
