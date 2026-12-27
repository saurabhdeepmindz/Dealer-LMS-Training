/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/models/dealer-score.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-006-BE-08
 * @story US-DLR01-006
 * @contract TBD-DLR01-09, TBD-DLR01-12, TBD-DLR01-13 (TBD-Future)
 * @slice 6  @action new  @kind model
 */

/**
 * Class RTM: ST-DLR01-006-BE-08 | US-DLR01-006 | TBD-DLR01-09, TBD-DLR01-12, TBD-DLR01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerScoreModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerScoreModel {
  // TODO: Table dealer_score: id, tenant_id, dealer_id, month, score, measures, formula_version, state
  //       (scored, no_data)
  // TODO: Rule: Unique on tenant, dealer and month
}
