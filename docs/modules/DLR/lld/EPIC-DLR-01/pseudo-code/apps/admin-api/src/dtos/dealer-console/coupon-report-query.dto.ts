/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/coupon-report-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-002-BE-02
 * @story US-DLR01-002
 * @contract TBD-DLR01-02 (TBD-Future)
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-DLR01-002-BE-02 | US-DLR01-002 | TBD-DLR01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponReportQueryDto
 * In plain words: Checks the filter, sort and page values of the dealer coupon list.
 * @dependencies DealerCouponLists (ST-DLR01-002-BE-06); DealerConsoleLimits.maxPageSize (ST-DLR01-010-BE-04); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponReportQueryDto {

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-02
   * In plain words: state: issued, valid, redeemed or expired; dates from and to: dates, from not after to; sort: names from DealerCouponLists only.
   * @dependencies DealerCouponLists (ST-DLR01-002-BE-06); DealerConsoleLimits.maxPageSize (ST-DLR01-010-BE-04); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  rules(): void {
    // TODO: 1 state: issued, valid, redeemed or expired; dates from and to: dates, from not after to;
    //       sort: names from DealerCouponLists only.
    // TODO: 2 page and pageSize: whole numbers, pageSize at most DealerConsoleLimits.maxPageSize
    //       (larger is refused, not cut).
    // TODO: 3 No dealer id field: the dealer comes from the session. Unknown fields are refused by
    //       StrictValidationPipe.
  }
}
