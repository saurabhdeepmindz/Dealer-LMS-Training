/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/models/tenant-deletion-step.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-006-BE-06
 * @story US-TNT01-006
 * @contract none
 * @slice 6  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT01-006-BE-06 | US-TNT01-006 | none | criteria none of its own (platform controls apply)
 * @class TenantDeletionStep
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantDeletionStep {
  // TODO: LLD says: (model)
  // TODO: Table tenant_deletion_step: tenant_id, step, done_at
  // TODO: Rule: Lets the deletion job repeat safely
}
