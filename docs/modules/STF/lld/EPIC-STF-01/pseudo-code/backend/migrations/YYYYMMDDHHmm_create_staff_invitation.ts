/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_invitation.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-005-BE-07
 * @story US-STF01-005
 * @contract none
 * @slice 5  @action new  @kind migration
 */

/**
 * Class RTM: ST-STF01-005-BE-07 | US-STF01-005 | none | criteria AC-SEC-STF01-39-07
 * @class CreateStaffInvitationMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateStaffInvitationMigration {

  /**
   * @story US-STF01-005  @contract none  @subtask ST-STF01-005-BE-07
   * In plain words: create table staff_invitation with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table staff_invitation with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of staff_invitation: id, tenant_id, user_id, value_hash, expires_at, used_at,
    //       invalidated_at, sent_by
  }

  /**
   * @story US-STF01-005  @contract none  @subtask ST-STF01-005-BE-07
   * In plain words: drop staff_invitation in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop staff_invitation in reverse order of creation (policy first, then table).
  }
}
