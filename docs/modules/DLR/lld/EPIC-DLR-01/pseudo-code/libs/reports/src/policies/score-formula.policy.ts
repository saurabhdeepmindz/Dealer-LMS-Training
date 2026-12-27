/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/score-formula.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-07
 * @story US-DLR01-007
 * @contract TBD-DLR01-11 (TBD-Future)
 * @slice 7  @action new  @kind policy
 */

/**
 * Class RTM: ST-DLR01-007-BE-07 | US-DLR01-007 | TBD-DLR01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoreFormulaPolicy
 * In plain words: Keeps the rules of a valid formula in one place.
 * @dependencies WeightsInvalidException (ST-DLR01-007-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoreFormulaPolicy {

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-11 (TBD-Future)  @subtask ST-DLR01-007-BE-07
   * In plain words: check that every measure key is one of used, finished, assessed and appears once.
   * @dependencies WeightsInvalidException (ST-DLR01-007-BE-10)
   */
  assertValid(): void {
    // TODO: 1 Check that every measure key is one of used, finished, assessed and appears once.
    // TODO: 2 Check that the weights are whole numbers from 0 to 100 and add up to exactly 100.
    // TODO: 3 Otherwise throw WeightsInvalidException naming the field (422).
  }
}
