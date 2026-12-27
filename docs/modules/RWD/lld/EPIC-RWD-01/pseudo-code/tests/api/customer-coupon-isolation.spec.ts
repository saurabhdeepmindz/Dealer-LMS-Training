/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/customer-coupon-isolation.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-005-BE-07
 * @story US-RWD01-005
 * @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)
 * @slice 5  @action new  @kind test
 */

/**
 * Class RTM: ST-RWD01-005-BE-07 | US-RWD01-005 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CustomerCouponIsolationSpec
 * In plain words: Test that a customer sees only own coupons and never an expired coupon as valid.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerCouponIsolationSpec {

  /**
   * @story US-RWD01-005  @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)  @subtask ST-RWD01-005-BE-07
   * In plain words: seed coupons for customer A and customer B; sign in as A and read the coupon list.
   * @dependencies none
   */
  assertOtherCustomerNotFound(): void {
    // TODO: 1 Seed coupons for customer A and customer B; sign in as A and read the coupon list.
    // TODO: 2 Expect only A's coupons; send B's coupon id or customer id in the query and expect it
    //       ignored or 404, with no data of B.
  }

  /**
   * @story US-RWD01-005  @contract TBD-RWD01-09, TBD-RWD01-10 (TBD-Future)  @subtask ST-RWD01-005-BE-07
   * In plain words: seed a Valid coupon whose expiry is one second before the clock; read the list.
   * @dependencies none
   */
  assertExpiredNeverValid(): void {
    // TODO: 1 Seed a Valid coupon whose expiry is one second before the clock; read the list.
    // TODO: 2 Expect state Expired; move the clock back and expect Valid again (the state is worked
    //       out, not stored).
  }
}
