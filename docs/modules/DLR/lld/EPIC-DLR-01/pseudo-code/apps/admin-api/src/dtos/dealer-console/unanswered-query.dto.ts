/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/unanswered-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-004-BE-02
 * @story US-DLR01-004
 * @contract TBD-DLR01-05 (TBD-Future)
 * @slice 4  @action new  @kind dto
 */

/**
 * Class RTM: ST-DLR01-004-BE-02 | US-DLR01-004 | TBD-DLR01-05 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class UnansweredQueryDto
 * In plain words: Checks the period, handled filter and page of the question list.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UnansweredQueryDto {

  /**
   * @story US-DLR01-004  @contract TBD-DLR01-05 (TBD-Future)  @subtask ST-DLR01-004-BE-02
   * In plain words: period: this_month, last_month or custom with from and to as for the dashboard; handled: yes, no or all; sort: timesAsked or lastAsked.
   * @dependencies none
   */
  rules(): void {
    // TODO: 1 period: this_month, last_month or custom with from and to as for the dashboard; handled:
    //       yes, no or all; sort: timesAsked or lastAsked.
    // TODO: 2 page and pageSize: whole numbers, pageSize within the limit; no dealer id field.
  }
}
