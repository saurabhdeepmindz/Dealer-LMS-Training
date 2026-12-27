/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/models/dealer-question-mark.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-005-BE-06
 * @story US-DLR01-005
 * @contract TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future)
 * @slice 5  @action new  @kind model
 */

/**
 * Class RTM: ST-DLR01-005-BE-06 | US-DLR01-005 | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerQuestionMarkModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerQuestionMarkModel {
  // TODO: Table dealer_question_mark: id, tenant_id, dealer_id, question_key, kind (handled,
  //       passed_on), staff_id, marked_at
  // TODO: Rule: Unique on tenant, dealer, question and kind
}
