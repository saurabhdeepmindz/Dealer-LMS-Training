/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/models/staff-mail-record.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-010-BE-05
 * @story US-STF01-010
 * @contract none
 * @slice 10  @action new  @kind model
 */

/**
 * Class RTM: ST-STF01-010-BE-05 | US-STF01-010 | none | criteria none of its own (platform controls apply)
 * @class StaffMailRecord
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffMailRecord {
  // TODO: LLD says: (model, extends BaseModel)
  // TODO: Table staff_mail_record: id, tenant_id, user_id, type, sent_at, result
  // TODO: Rule: No link and no body kept
}
