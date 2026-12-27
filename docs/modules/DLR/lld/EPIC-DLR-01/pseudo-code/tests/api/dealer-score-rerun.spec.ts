/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-score-rerun.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-006-BE-13
 * @story US-DLR01-006
 * @contract TBD-DLR01-09 (TBD-Future)
 * @slice 6  @action new  @kind test
 */

/**
 * Class RTM: ST-DLR01-006-BE-13 | US-DLR01-006 | TBD-DLR01-09 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerScoreRerunSpec
 * In plain words: Test of the score run: rollback on failure, no dealer scored twice, no-data dealer.
 * @dependencies ScoreRunFailedException (ST-DLR01-006-BE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerScoreRerunSpec {

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09 (TBD-Future)  @subtask ST-DLR01-006-BE-13
   * In plain words: make the third dealer's measures fail; run the month.
   * @dependencies ScoreRunFailedException (ST-DLR01-006-BE-11)
   */
  assertRollbackOnFailure(): void {
    // TODO: 1 Make the third dealer's measures fail; run the month.
    // TODO: 2 Expect ScoreRunFailedException and no row in dealer_score for the month (the unit of
    //       work is rolled back).
  }

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09 (TBD-Future)  @subtask ST-DLR01-006-BE-13
   * In plain words: run the month twice with the same formula.
   * @dependencies none
   */
  assertNoDealerScoredTwice(): void {
    // TODO: 1 Run the month twice with the same formula.
    // TODO: 2 Expect one row per dealer and month; with a new formula version expect the rows
    //       replaced, still one per dealer.
  }

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09 (TBD-Future)  @subtask ST-DLR01-006-BE-13
   * In plain words: seed a dealer with no customers in the month.
   * @dependencies none
   */
  assertNoDataDealer(): void {
    // TODO: 1 Seed a dealer with no customers in the month.
    // TODO: 2 Expect state no_data, no score and the dealer left out of the average.
  }
}
