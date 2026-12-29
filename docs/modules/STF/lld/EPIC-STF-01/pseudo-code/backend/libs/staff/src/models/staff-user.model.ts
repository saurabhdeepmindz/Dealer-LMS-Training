/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/models/staff-user.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-13
 * @story US-STF01-001
 * @contract none
 * @slice 1  @action new  @kind model
 */

/**
 * Class RTM: ST-STF01-001-BE-13 | US-STF01-001 | none | criteria AC-SEC-STF01-39-02
 * @class StaffUser
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies PasswordHasher (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffUser {
  // TODO: LLD says: (model, extends BaseModel)
  // TODO: Table staff_user: id, tenant_id, name, email (lower case, unique in the tenant), role_code,
  //       status (Invited, Active, Deactivated), dealer_id (dealer roles only), version, created_by
  // TODO: Rule: T1; the password is held in the credential table (LLD-EPIC-PLT-01), never here; one e-mail once per tenant
}
