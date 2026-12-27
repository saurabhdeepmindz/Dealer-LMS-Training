/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/models/tip-state.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-004-BE-05
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind model
 */

/**
 * Class RTM: ST-CUS03-004-BE-05 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class TipState
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TipState {
  // TODO: LLD says: (model)
  // TODO: Table tip_state: id, tenant_id, customer_id, lesson_id, tip_index, state (seen, skipped),
  //       updated_at
  // TODO: Rule: One row per customer, lesson and tip (unique); written in the same transaction as the
  //       lesson row of EPIC-CUS-02; no name or number; encrypted at rest at storage level
}
