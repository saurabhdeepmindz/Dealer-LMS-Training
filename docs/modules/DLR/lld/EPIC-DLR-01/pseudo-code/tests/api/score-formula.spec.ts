/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/score-formula.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-12
 * @story US-DLR01-007
 * @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)
 * @slice 7  @action new  @kind test
 */

/**
 * Class RTM: ST-DLR01-007-BE-12 | US-DLR01-007 | TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoreFormulaSpec
 * In plain words: Test of the formula: weights must add to 100, dealer roles refused, new version used by the next run.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoreFormulaSpec {

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)  @subtask ST-DLR01-007-BE-12
   * In plain words: save weights 50, 30, 30 and 50, 30, 10.
   * @dependencies none
   */
  assertWeightsMustAddTo100(): void {
    // TODO: 1 Save weights 50, 30, 30 and 50, 30, 10.
    // TODO: 2 Expect 422 for both with the field named and no new version stored.
  }

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)  @subtask ST-DLR01-007-BE-12
   * In plain words: call get, save and the scores route as Dealer Administrator, Dealer Staff and Content Owner.
   * @dependencies none
   */
  assertDealerRolesRefused(): void {
    // TODO: 1 Call get, save and the scores route as Dealer Administrator, Dealer Staff and Content
    //       Owner.
    // TODO: 2 Expect a refusal each time and a security-log entry.
  }

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)  @subtask ST-DLR01-007-BE-12
   * In plain words: save a new formula; run the score job for the month.
   * @dependencies none
   */
  assertNewVersionUsedNextRun(): void {
    // TODO: 1 Save a new formula; run the score job for the month.
    // TODO: 2 Expect the scores to carry the new formula_version.
  }
}
