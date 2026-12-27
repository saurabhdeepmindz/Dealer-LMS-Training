/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/repositories/progress/contract.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-05
 * @story US-CUS02-004
 * @contract API-PRG-02, API-PRG-04
 * @slice 4  @action new  @kind repository
 */

/**
 * Class RTM: ST-CUS02-004-BE-05 | US-CUS02-004 | API-PRG-02, API-PRG-04 | criteria none of its own (platform controls apply)
 * @class ProgressRepository
 * In plain words: The only place that reads or writes its table; every query is tenant-scoped and built with bound values. Others use it: No other table or repository holds lesson progress; any epic that reads a lesson state for a customer goes through listByCustomer (tip states are in TipStateRepository of EPIC-CUS-03).
 * @dependencies BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressRepository {

  /**
   * @story US-CUS02-004  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-004-BE-05
   * In plain words: query table progress through the model with the tenant filter and bound values.
   * @dependencies none
   */
  listByCustomer(): void {
    // TODO: Query table progress through the model with the tenant filter and bound values.
    // TODO: No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id,
    //       customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at
  }

  /**
   * @story US-CUS02-004  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-004-BE-05
   * In plain words: read table progress by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.
   * @dependencies BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
   */
  findForUpdate(): void {
    // TODO: Read table progress by the key in the method name; the tenant filter is always on
    //       (BaseModel.forTenant); return nothing when absent.
    // TODO: No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id,
    //       customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at
  }

  /**
   * @story US-CUS02-004  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-004-BE-05
   * In plain words: query table progress through the model with the tenant filter and bound values.
   * @dependencies none
   */
  upsertStep(): void {
    // TODO: Query table progress through the model with the tenant filter and bound values.
    // TODO: No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id,
    //       customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at
  }

  /**
   * @story US-CUS02-004  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-004-BE-05
   * In plain words: query table progress through the model with the tenant filter and bound values.
   * @dependencies none
   */
  deleteOlderThan(): void {
    // TODO: Query table progress through the model with the tenant filter and bound values.
    // TODO: No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id,
    //       customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at
  }
}
