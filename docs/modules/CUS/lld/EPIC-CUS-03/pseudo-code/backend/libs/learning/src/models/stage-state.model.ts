/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/models/stage-state.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-002-BE-05
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind model
 */

/**
 * Class RTM: ST-CUS03-002-BE-05 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class StageState
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageState {
  // TODO: LLD says: (model)
  // TODO: Table stage_state: id, tenant_id, customer_id, stage_id, state (locked, open, done),
  //       done_at, updated_at
  // TODO: Rule: One row per customer and stage; written in the same transaction as the tip save and
  //       the completion; no personal field
}
