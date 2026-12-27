/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/score-formula.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-01
 * @story US-DLR01-007
 * @contract TBD-DLR01-10, TBD-DLR01-11 (TBD-Future)
 * @slice 7  @action new  @kind controller
 */

/**
 * Class RTM: ST-DLR01-007-BE-01 | US-DLR01-007 | TBD-DLR01-10, TBD-DLR01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoreFormulaController
 * In plain words: Thin door for the score formula routes (get, save).
 * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); ScoreFormulaSetting.read (ST-DLR01-007-BE-06); ScoreFormulaTransformer (ST-DLR01-007-BE-05); SaveScoreFormulaDto (ST-DLR01-007-BE-03); ScoreFormulaSetting.save (ST-DLR01-007-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoreFormulaController {

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-10, TBD-DLR01-11 (TBD-Future)  @subtask ST-DLR01-007-BE-01
   * In plain words: route needs dealer.console.formula (RequirePermission); only the Tenant Administrator passes.
   * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); ScoreFormulaSetting.read (ST-DLR01-007-BE-06); ScoreFormulaTransformer (ST-DLR01-007-BE-05)
   */
  get(): void {
    // TODO: 1 Route needs dealer.console.formula (RequirePermission); only the Tenant Administrator
    //       passes.
    // TODO: 2 Call ScoreFormulaSetting.read; return the latest version, or 'not set', through
    //       ScoreFormulaTransformer.
  }

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-10, TBD-DLR01-11 (TBD-Future)  @subtask ST-DLR01-007-BE-01
   * In plain words: same permission; validate the body with SaveScoreFormulaDto; take the Idempotency-Key.
   * @dependencies SaveScoreFormulaDto (ST-DLR01-007-BE-03); ScoreFormulaSetting.save (ST-DLR01-007-BE-06)
   */
  save(): void {
    // TODO: 1 Same permission; validate the body with SaveScoreFormulaDto; take the Idempotency-Key.
    // TODO: 2 Call ScoreFormulaSetting.save; answer with the new version through the transformer.
  }
}
