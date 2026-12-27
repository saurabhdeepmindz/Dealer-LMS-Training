/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/models/offboarding-record.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-005-BE-06
 * @story US-TNT01-005
 * @contract none
 * @slice 5  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT01-005-BE-06 | US-TNT01-005 | none | criteria none of its own (platform controls apply)
 * @class OffboardingRecord
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OffboardingRecord {
  // TODO: LLD says: (model, platform-owned)
  // TODO: Table offboarding_record: tenant_id, reason, by_user, at, deletion_due_on, data_deleted_at
  // TODO: Rule: Kept after the data is deleted
}
