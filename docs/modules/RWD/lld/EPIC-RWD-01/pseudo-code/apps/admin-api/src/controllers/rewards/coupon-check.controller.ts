/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/controllers/rewards/coupon-check.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-006-BE-01
 * @story US-RWD01-006
 * @contract TBD-RWD01-11 (TBD-Future)
 * @slice 6  @action new  @kind controller
 */

/**
 * Class RTM: ST-RWD01-006-BE-01 | US-RWD01-006 | TBD-RWD01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponCheckController
 * In plain words: Thin door for the check of a coupon code by dealer staff.
 * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); CheckCouponDto (ST-RWD01-006-BE-02); CouponCheckService.check (ST-RWD01-006-BE-04); FailClosedRunner (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); CouponCheckTransformer (ST-RWD01-006-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponCheckController {

  /**
   * @story US-RWD01-006  @contract TBD-RWD01-11 (TBD-Future)  @subtask ST-RWD01-006-BE-01
   * In plain words: route needs rewards.coupons.check (RequirePermission); TenantOpenGuard refuses a suspended or offboarded tenant with the standard refusal.
   * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); CheckCouponDto (ST-RWD01-006-BE-02); CouponCheckService.check (ST-RWD01-006-BE-04); FailClosedRunner (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); CouponCheckTransformer (ST-RWD01-006-BE-03)
   */
  check(): void {
    // TODO: 1 Route needs rewards.coupons.check (RequirePermission); TenantOpenGuard refuses a
    //       suspended or offboarded tenant with the standard refusal.
    // TODO: 2 Validate the body with CheckCouponDto; tenant, dealer and staff member come from the
    //       session, never from the body.
    // TODO: 3 Call CouponCheckService.check inside FailClosedRunner; return valid with the value to
    //       give, or exactly one reason, through CouponCheckTransformer.
  }
}
