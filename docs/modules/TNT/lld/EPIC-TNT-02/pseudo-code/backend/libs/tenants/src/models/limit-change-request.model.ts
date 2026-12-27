/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/limit-change-request.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-008-BE-05
 * @story US-TNT02-008
 * @contract none
 * @slice 8  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT02-008-BE-05 | US-TNT02-008 | none | criteria none of its own (platform controls apply)
 * @class LimitChangeRequest
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LimitChangeRequest {
  // TODO: LLD says: (model, extends BaseModel)
  // TODO: Table limit_change_request: id, tenant_id, requested_by, capability, requested_amount,
  //       reason (limited length), created_at
  // TODO: Rule: T1 and row-level policy; reason shown as text
}
