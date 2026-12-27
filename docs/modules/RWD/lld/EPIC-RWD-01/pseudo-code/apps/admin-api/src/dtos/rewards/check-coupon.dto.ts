/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/check-coupon.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-006-BE-02
 * @story US-RWD01-006
 * @contract TBD-RWD01-11 (TBD-Future)
 * @slice 6  @action new  @kind dto
 */

/**
 * Class RTM: ST-RWD01-006-BE-02 | US-RWD01-006 | TBD-RWD01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CheckCouponDto
 * In plain words: Checks the shape of a coupon code before any lookup.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CheckCouponDto {

  /**
   * @story US-RWD01-006  @contract TBD-RWD01-11 (TBD-Future)  @subtask ST-RWD01-006-BE-02
   * In plain words: code: text of 16 to 64 characters, capital letters, digits and hyphens only (suggested pattern; the code format is not settled, D-19).
   * @dependencies none
   */
  rules(): void {
    // TODO: 1 code: text of 16 to 64 characters, capital letters, digits and hyphens only (suggested
    //       pattern; the code format is not settled, D-19).
    // TODO: 2 An empty code or one with other characters is refused 422 before any lookup; no other
    //       field is accepted.
  }
}
