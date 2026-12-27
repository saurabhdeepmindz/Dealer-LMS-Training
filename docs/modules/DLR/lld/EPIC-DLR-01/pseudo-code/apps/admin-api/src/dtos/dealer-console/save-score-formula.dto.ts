/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/save-score-formula.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-03
 * @story US-DLR01-007
 * @contract TBD-DLR01-11 (TBD-Future)
 * @slice 7  @action new  @kind dto
 */

/**
 * Class RTM: ST-DLR01-007-BE-03 | US-DLR01-007 | TBD-DLR01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class SaveScoreFormulaDto
 * In plain words: Checks the measures and weights of a formula.
 * @dependencies ScoreFormulaPolicy (ST-DLR01-007-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SaveScoreFormulaDto {

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-11 (TBD-Future)  @subtask ST-DLR01-007-BE-03
   * In plain words: measures: a list of keys from the allowed three: used, finished, assessed; each at most once.
   * @dependencies ScoreFormulaPolicy (ST-DLR01-007-BE-07)
   */
  rules(): void {
    // TODO: 1 measures: a list of keys from the allowed three: used, finished, assessed; each at most
    //       once.
    // TODO: 2 weights: one whole number from 0 to 100 for each measure; the sum is checked by
    //       ScoreFormulaPolicy.
    // TODO: 3 Unknown fields are refused.
  }
}
