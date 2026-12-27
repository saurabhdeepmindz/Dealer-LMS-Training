/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/scores-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-04
 * @story US-DLR01-007
 * @contract TBD-DLR01-12 (TBD-Future)
 * @slice 7  @action new  @kind dto
 */

/**
 * Class RTM: ST-DLR01-007-BE-04 | US-DLR01-007 | TBD-DLR01-12 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoresQueryDto
 * In plain words: Checks the month and page of the scores list.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoresQueryDto {

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-12 (TBD-Future)  @subtask ST-DLR01-007-BE-04
   * In plain words: month: YYYY-MM, not in the future; default is the last closed month.
   * @dependencies none
   */
  rules(): void {
    // TODO: 1 month: YYYY-MM, not in the future; default is the last closed month.
    // TODO: 2 page and pageSize: whole numbers within the limit.
  }
}
