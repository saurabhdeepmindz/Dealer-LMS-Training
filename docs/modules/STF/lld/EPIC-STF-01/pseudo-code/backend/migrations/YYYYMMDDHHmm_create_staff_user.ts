/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_user.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-15
 * @story US-STF01-001
 * @contract none
 * @slice 1  @action new  @kind migration
 */

/**
 * Class RTM: ST-STF01-001-BE-15 | US-STF01-001 | none | criteria AC-SEC-STF01-39-02
 * @class CreateStaffUserMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateStaffUserMigration {

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-15
   * In plain words: create table staff_user with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table staff_user with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
    // TODO: Columns of staff_user: id, tenant_id, name, email (lower case, unique in the tenant),
    //       role_code, status (Invited, Active, Deactivated), dealer_id (dealer roles only),
    //       version, created_by, created_at, updated_at
    // TODO: No password column: the password is a row of the credential table (LLD-EPIC-PLT-01).
  }

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-15
   * In plain words: drop staff_user, platform_staff in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop staff_user (policy first, then table).
  }
}
