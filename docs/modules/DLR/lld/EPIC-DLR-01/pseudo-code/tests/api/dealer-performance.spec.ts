/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-performance.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-008-BE-06
 * @story US-DLR01-008
 * @contract TBD-DLR01-13 (TBD-Future)
 * @slice 8  @action new  @kind test
 */

/**
 * Class RTM: ST-DLR01-008-BE-06 | US-DLR01-008 | TBD-DLR01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerPerformanceSpec
 * In plain words: Test of the performance report: own dealer only, average without names, status when the month is not closed.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerPerformanceSpec {

  /**
   * @story US-DLR01-008  @contract TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-008-BE-06
   * In plain words: seed scores for D1 and D2; read as D1 with D2's id in the query.
   * @dependencies none
   */
  assertOwnDealerOnly(): void {
    // TODO: 1 Seed scores for D1 and D2; read as D1 with D2's id in the query.
    // TODO: 2 Expect D1's score only.
  }

  /**
   * @story US-DLR01-008  @contract TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-008-BE-06
   * In plain words: read the report.
   * @dependencies none
   */
  assertAverageHasNoNames(): void {
    // TODO: 1 Read the report.
    // TODO: 2 Expect the average as one number and no dealer name or score of another dealer anywhere
    //       in the answer.
  }

  /**
   * @story US-DLR01-008  @contract TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-008-BE-06
   * In plain words: read the current month and a month with no formula.
   * @dependencies none
   */
  assertStatusWhenNotClosed(): void {
    // TODO: 1 Read the current month and a month with no formula.
    // TODO: 2 Expect in progress and not set, with no number in either.
  }
}
