/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/coupon-redeem-race.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-007-BE-09
 * @story US-RWD01-007
 * @contract TBD-RWD01-12 (TBD-Future)
 * @slice 7  @action new  @kind test
 */

/**
 * Class RTM: ST-RWD01-007-BE-09 | US-RWD01-007 | TBD-RWD01-12 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponRedeemRaceSpec
 * In plain words: Test that a coupon is redeemed exactly once and that rights are read on every request.
 * @dependencies AlreadyUsedException (ST-RWD01-007-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponRedeemRaceSpec {

  /**
   * @story US-RWD01-007  @contract TBD-RWD01-12 (TBD-Future)  @subtask ST-RWD01-007-BE-09
   * In plain words: start two redeem calls for the same code at the same moment from two dealers.
   * @dependencies AlreadyUsedException (ST-RWD01-007-BE-07)
   */
  assertTwoAtOnceOneWins(): void {
    // TODO: 1 Start two redeem calls for the same code at the same moment from two dealers.
    // TODO: 2 Expect exactly one success, one AlreadyUsedException (409 with the date) and one row in
    //       redemption.
  }

  /**
   * @story US-RWD01-007  @contract TBD-RWD01-12 (TBD-Future)  @subtask ST-RWD01-007-BE-09
   * In plain words: redeem as a staff member; remove the permission; redeem again in the same session.
   * @dependencies none
   */
  assertRoleChangeAppliesNextRequest(): void {
    // TODO: 1 Redeem as a staff member; remove the permission; redeem again in the same session.
    // TODO: 2 Expect the second call refused: the rights are read on every request.
  }

  /**
   * @story US-RWD01-007  @contract TBD-RWD01-12 (TBD-Future)  @subtask ST-RWD01-007-BE-09
   * In plain words: deactivate the staff member; call redeem with a genuine code.
   * @dependencies none
   */
  assertDeactivatedStaffRefused(): void {
    // TODO: 1 Deactivate the staff member; call redeem with a genuine code.
    // TODO: 2 Expect a refusal and the coupon still Valid.
  }
}
