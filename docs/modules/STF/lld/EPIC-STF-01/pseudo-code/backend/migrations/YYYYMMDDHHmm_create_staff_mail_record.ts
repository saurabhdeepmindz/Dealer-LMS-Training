/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_mail_record.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-010-BE-06
 * @story US-STF01-010
 * @contract none
 * @slice 10  @action new  @kind migration
 */

/**
 * Class RTM: ST-STF01-010-BE-06 | US-STF01-010 | none | criteria none of its own (platform controls apply)
 * @class CreateStaffMailRecordMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateStaffMailRecordMigration {

  /**
   * @story US-STF01-010  @contract none  @subtask ST-STF01-010-BE-06
   * In plain words: create table staff_mail_record with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table staff_mail_record with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of staff_mail_record: id, tenant_id, user_id, type, sent_at, result
  }

  /**
   * @story US-STF01-010  @contract none  @subtask ST-STF01-010-BE-06
   * In plain words: drop staff_mail_record in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop staff_mail_record in reverse order of creation (policy first, then table).
  }
}
