/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/score-calculator.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-006-BE-03
 * @story US-DLR01-006
 * @contract TBD-DLR01-09 (TBD-Future)
 * @slice 6  @action new  @kind policy
 */

/**
 * Class RTM: ST-DLR01-006-BE-03 | US-DLR01-006 | TBD-DLR01-09 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoreCalculator
 * In plain words: Keeps the arithmetic of the score in one small class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoreCalculator {

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09 (TBD-Future)  @subtask ST-DLR01-006-BE-03
   * In plain words: take the three measures of the dealer (used, finished, assessed) as shares of the customers of the dealer in the month, each from 0 to 1.
   * @dependencies none
   */
  compute(): void {
    // TODO: 1 Take the three measures of the dealer (used, finished, assessed) as shares of the
    //       customers of the dealer in the month, each from 0 to 1.
    // TODO: 2 Multiply each by its weight of the formula (weights add to 100) and add them; round to a
    //       whole number from 0 to 100.
    // TODO: 3 A dealer with no customers in the month gets no number: return the state no_data.
  }

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09 (TBD-Future)  @subtask ST-DLR01-006-BE-03
   * In plain words: add the scores of the dealers that have a number and divide by their count; dealers with no data are left out.
   * @dependencies none
   */
  average(): void {
    // TODO: 1 Add the scores of the dealers that have a number and divide by their count; dealers with
    //       no data are left out.
    // TODO: 2 With no scored dealer return no average (not 0).
  }
}
