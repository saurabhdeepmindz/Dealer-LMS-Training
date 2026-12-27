/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/models/progress.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-04
 * @story US-CUS02-004
 * @contract API-PRG-02, API-PRG-04
 * @slice 4  @action new  @kind model
 */

/**
 * Class RTM: ST-CUS02-004-BE-04 | US-CUS02-004 | API-PRG-02, API-PRG-04 | criteria none of its own (platform controls apply)
 * @class Progress
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies EncryptionBaseline (LLD-EPIC-PLT-01, ST-PLT01-014-IN-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class Progress {
  // TODO: LLD says: (model)
  // TODO: Table progress: id, tenant_id, customer_id, lesson_id, state (seen, skipped, done),
  //       tip_index, saved_at
  // TODO: Rule: One row per tenant, customer and lesson (unique); written in one transaction with the
  //       stage state; personal data, encrypted at rest (storage level, EncryptionBaseline); removed by the
  //       retention job
}
