/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/coupon-forgery.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-004-BE-10
 * @story US-RWD01-004
 * @contract TBD-RWD01-08 (TBD-Future)
 * @slice 4  @action new  @kind test
 */

/**
 * Class RTM: ST-RWD01-004-BE-10 | US-RWD01-004 | TBD-RWD01-08 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponForgerySpec
 * In plain words: Test that a coupon cannot be forged or created from outside.
 * @dependencies CouponCodeSigner.verify (ST-RWD01-004-BE-02); RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponForgerySpec {

  /**
   * @story US-RWD01-004  @contract TBD-RWD01-08 (TBD-Future)  @subtask ST-RWD01-004-BE-10
   * In plain words: issue a coupon; change one character of its code; call CouponCodeSigner.verify.
   * @dependencies CouponCodeSigner.verify (ST-RWD01-004-BE-02)
   */
  assertChangedCharacterFails(): void {
    // TODO: 1 Issue a coupon; change one character of its code; call CouponCodeSigner.verify.
    // TODO: 2 Expect not genuine for every position of the code that is changed.
  }

  /**
   * @story US-RWD01-004  @contract TBD-RWD01-08 (TBD-Future)  @subtask ST-RWD01-004-BE-10
   * In plain words: issue a coupon; build a code with the same random part and a different value or tier.
   * @dependencies none
   */
  assertChangedValueFails(): void {
    // TODO: 1 Issue a coupon; build a code with the same random part and a different value or tier.
    // TODO: 2 Expect the signature check to fail.
  }

  /**
   * @story US-RWD01-004  @contract TBD-RWD01-08 (TBD-Future)  @subtask ST-RWD01-004-BE-10
   * In plain words: issue a coupon for tenant A; verify it as tenant B.
   * @dependencies none
   */
  assertOtherTenantFails(): void {
    // TODO: 1 Issue a coupon for tenant A; verify it as tenant B.
    // TODO: 2 Expect not genuine: the key of the tenant is part of the signature.
  }

  /**
   * @story US-RWD01-004  @contract TBD-RWD01-08 (TBD-Future)  @subtask ST-RWD01-004-BE-10
   * In plain words: collect all routes with RouteInventory.collect.
   * @dependencies RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16)
   */
  assertNoCreateRoute(): void {
    // TODO: 1 Collect all routes with RouteInventory.collect.
    // TODO: 2 Expect no route that creates a coupon; call each coupon route with POST and a body that
    //       looks like a coupon and expect 404 or 405.
  }
}
