/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/coupon-check.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-006-BE-03
 * @story US-RWD01-006
 * @contract TBD-RWD01-11 (TBD-Future)
 * @slice 6  @action new  @kind transformer
 */

/**
 * Class RTM: ST-RWD01-006-BE-03 | US-RWD01-006 | TBD-RWD01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponCheckTransformer
 * In plain words: Builds the answer of a check so that only what staff need leaves.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponCheckTransformer {

  /**
   * @story US-RWD01-006  @contract TBD-RWD01-11 (TBD-Future)  @subtask ST-RWD01-006-BE-03
   * In plain words: return result (valid or one reason: not genuine, expired, already used with the date, not valid at this dealer), the value to give and the customer's first name for comparison at the ...
   * @dependencies none
   */
  toBody(): void {
    // TODO: 1 Return result (valid or one reason: not genuine, expired, already used with the date,
    //       not valid at this dealer), the value to give and the customer's first name for comparison at the
    //       counter.
    // TODO: 2 Never return the full code, the phone number, the loyalty identifier or another dealer's
    //       name.
  }
}
