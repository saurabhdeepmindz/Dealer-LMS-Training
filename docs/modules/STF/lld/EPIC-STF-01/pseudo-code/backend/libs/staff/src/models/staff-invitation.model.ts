/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/models/staff-invitation.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-005-BE-06
 * @story US-STF01-005
 * @contract none
 * @slice 5  @action new  @kind model
 */

/**
 * Class RTM: ST-STF01-005-BE-06 | US-STF01-005 | none | criteria AC-SEC-STF01-39-07
 * @class StaffInvitation
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffInvitation {
  // TODO: LLD says: (model, extends BaseModel)
  // TODO: Table staff_invitation: id, tenant_id, user_id, value_hash, expires_at, used_at,
  //       invalidated_at, sent_by
  // TODO: Rule: Hash only (TokenFactory.hashForStore); one open invitation per user
}
