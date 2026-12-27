/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/customer-api/src/dtos/rewards/coupon-list-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-005-BE-02
 * @story US-RWD01-005
 * @contract TBD-RWD01-10 (TBD-Future)
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-RWD01-005-BE-02 | US-RWD01-005 | TBD-RWD01-10 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponListQueryDto
 * In plain words: Checks the filter, sort and page values of the customer's coupon list.
 * @dependencies SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponListQueryDto {

  /**
   * @story US-RWD01-005  @contract TBD-RWD01-10 (TBD-Future)  @subtask ST-RWD01-005-BE-02
   * In plain words: state: valid, redeemed or expired; sort: expiresAt or issuedAt; both checked by SortFilterWhitelist, any other name is refused 422.
   * @dependencies SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  rules(): void {
    // TODO: 1 state: valid, redeemed or expired; sort: expiresAt or issuedAt; both checked by
    //       SortFilterWhitelist, any other name is refused 422.
    // TODO: 2 page and pageSize: whole numbers; pageSize at most 50 (suggested); no customer id field.
  }
}
