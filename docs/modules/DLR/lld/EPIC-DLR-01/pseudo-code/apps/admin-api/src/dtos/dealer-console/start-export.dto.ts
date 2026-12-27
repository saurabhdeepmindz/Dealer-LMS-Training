/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/start-export.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-003-BE-02
 * @story US-DLR01-003
 * @contract TBD-DLR01-03 (TBD-Future)
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-DLR01-003-BE-02 | US-DLR01-003 | TBD-DLR01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class StartExportDto
 * In plain words: Checks the filter of an export request.
 * @dependencies CouponReportQueryDto (ST-DLR01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StartExportDto {

  /**
   * @story US-DLR01-003  @contract TBD-DLR01-03 (TBD-Future)  @subtask ST-DLR01-003-BE-02
   * In plain words: same fields and rules as CouponReportQueryDto for state, from and to; no page fields (the export takes every row of the filter).
   * @dependencies CouponReportQueryDto (ST-DLR01-002-BE-02)
   */
  rules(): void {
    // TODO: 1 Same fields and rules as CouponReportQueryDto for state, from and to; no page fields
    //       (the export takes every row of the filter).
    // TODO: 2 Unknown fields and any dealer id are refused.
  }
}
