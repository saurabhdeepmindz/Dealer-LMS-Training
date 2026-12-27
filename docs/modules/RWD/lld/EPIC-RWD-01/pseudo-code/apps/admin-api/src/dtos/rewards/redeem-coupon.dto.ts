/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/redeem-coupon.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-007-BE-02
 * @story US-RWD01-007
 * @contract TBD-RWD01-12 (TBD-Future)
 * @slice 7  @action new  @kind dto
 */

/**
 * Class RTM: ST-RWD01-007-BE-02 | US-RWD01-007 | TBD-RWD01-12 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class RedeemCouponDto
 * In plain words: Checks the fields of a redeem call.
 * @dependencies CheckCouponDto (ST-RWD01-006-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RedeemCouponDto {

  /**
   * @story US-RWD01-007  @contract TBD-RWD01-12 (TBD-Future)  @subtask ST-RWD01-007-BE-02
   * In plain words: code: same pattern as CheckCouponDto.
   * @dependencies CheckCouponDto (ST-RWD01-006-BE-02)
   */
  rules(): void {
    // TODO: 1 code: same pattern as CheckCouponDto.
    // TODO: 2 Idempotency-Key header: 16 to 64 characters, required (missing is 400).
    // TODO: 3 No dealer, staff or tenant field: they come from the session.
  }
}
