/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/models/score-formula.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-08
 * @story US-DLR01-007
 * @contract TBD-DLR01-10, TBD-DLR01-11 (TBD-Future)
 * @slice 7  @action new  @kind model
 */

/**
 * Class RTM: ST-DLR01-007-BE-08 | US-DLR01-007 | TBD-DLR01-10, TBD-DLR01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoreFormulaModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoreFormulaModel {
  // TODO: Table score_formula: id, tenant_id, version, measures, weights, created_by, created_at
  // TODO: Rule: A new row per change; the latest is used
}
