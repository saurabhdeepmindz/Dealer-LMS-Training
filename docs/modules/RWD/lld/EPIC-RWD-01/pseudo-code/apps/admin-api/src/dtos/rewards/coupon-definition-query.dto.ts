/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/coupon-definition-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-04
 * @story US-RWD01-003
 * @contract TBD-RWD01-04 (TBD-Future)
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-RWD01-003-BE-04 | US-RWD01-003 | TBD-RWD01-04 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponDefinitionQueryDto
 * In plain words: Checks the sort, filter and page values of the definition list.
 * @dependencies CouponDefinitionLists (ST-RWD01-003-BE-09); SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponDefinitionQueryDto {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-04 (TBD-Future)  @subtask ST-RWD01-003-BE-04
   * In plain words: sort and filter names must be on the list in CouponDefinitionLists (SortFilterWhitelist); any other name is refused 422.
   * @dependencies CouponDefinitionLists (ST-RWD01-003-BE-09); SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  rules(): void {
    // TODO: 1 sort and filter names must be on the list in CouponDefinitionLists
    //       (SortFilterWhitelist); any other name is refused 422.
    // TODO: 2 page: whole number 1 or more; pageSize: whole number 1 to 50 (suggested maximum); larger
    //       values are refused, not cut.
  }
}
