/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_role.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-009-BE-06
 * @story US-STF01-009
 * @contract none
 * @slice 9  @action new  @kind migration
 */

/**
 * Class RTM: ST-STF01-009-BE-06 | US-STF01-009 | none | criteria none of its own (platform controls apply)
 * @class CreateStaffRoleMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateStaffRoleMigration {

  /**
   * @story US-STF01-009  @contract none  @subtask ST-STF01-009-BE-06
   * In plain words: create table staff_role with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table staff_role with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
    // TODO: Columns of staff_role: code, scope (platform, tenant, dealer), level, permissions,
    //       menu_items, assignable_by_level, description
  }

  /**
   * @story US-STF01-009  @contract none  @subtask ST-STF01-009-BE-06
   * In plain words: drop staff_role in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop staff_role in reverse order of creation (policy first, then table).
  }
}
