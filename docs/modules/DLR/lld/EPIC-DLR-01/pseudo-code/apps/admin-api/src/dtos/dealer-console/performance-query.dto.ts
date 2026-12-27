/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/performance-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-008-BE-02
 * @story US-DLR01-008
 * @contract TBD-DLR01-13 (TBD-Future)
 * @slice 8  @action new  @kind dto
 */

/**
 * Class RTM: ST-DLR01-008-BE-02 | US-DLR01-008 | TBD-DLR01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class PerformanceQueryDto
 * In plain words: Checks the month of the performance report.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PerformanceQueryDto {

  /**
   * @story US-DLR01-008  @contract TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-008-BE-02
   * In plain words: month: YYYY-MM, not in the future; when missing the last closed month is used.
   * @dependencies none
   */
  rules(): void {
    // TODO: 1 month: YYYY-MM, not in the future; when missing the last closed month is used.
    // TODO: 2 No dealer id field.
  }
}
