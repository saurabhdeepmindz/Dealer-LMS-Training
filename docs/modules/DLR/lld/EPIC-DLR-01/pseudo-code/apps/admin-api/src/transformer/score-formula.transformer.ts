/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/score-formula.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-05
 * @story US-DLR01-007
 * @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)
 * @slice 7  @action new  @kind transformer
 */

/**
 * Class RTM: ST-DLR01-007-BE-05 | US-DLR01-007 | TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoreFormulaTransformer
 * In plain words: Builds the formula answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoreFormulaTransformer {

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)  @subtask ST-DLR01-007-BE-05
   * In plain words: return version, measures with weights, createdBy (name) and createdAt; when no formula exists return status not set.
   * @dependencies none
   */
  toBody(): void {
    // TODO: 1 Return version, measures with weights, createdBy (name) and createdAt; when no formula
    //       exists return status not set.
    // TODO: 2 No internal ids other than the version.
  }
}
