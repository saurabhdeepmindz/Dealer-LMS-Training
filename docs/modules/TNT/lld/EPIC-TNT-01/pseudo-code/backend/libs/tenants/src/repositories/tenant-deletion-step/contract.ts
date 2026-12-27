/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/repositories/tenant-deletion-step/contract.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-006-BE-05
 * @story US-TNT01-006
 * @contract none
 * @slice 6  @action new  @kind repository
 */

/**
 * Class RTM: ST-TNT01-006-BE-05 | US-TNT01-006 | none | criteria none of its own (platform controls apply)
 * @class TenantDeletionStepRepository
 * In plain words: The only place that reads or writes its table; every query is tenant-scoped and built with bound values.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantDeletionStepRepository {

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-05
   * In plain words: query table tenant_deletion_step through the model with the tenant filter and bound values.
   * @dependencies none
   */
  isDone(): void {
    // TODO: Query table tenant_deletion_step through the model with the tenant filter and bound
    //       values.
    // TODO: No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, step,
    //       done_at
  }

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-05
   * In plain words: change table tenant_deletion_step with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.
   * @dependencies none
   */
  markDone(): void {
    // TODO: Change table tenant_deletion_step with one conditional update (the WHERE clause holds the
    //       expected state), so that two callers at the same moment cannot both win; say how many rows
    //       changed.
    // TODO: No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, step,
    //       done_at
  }
}
