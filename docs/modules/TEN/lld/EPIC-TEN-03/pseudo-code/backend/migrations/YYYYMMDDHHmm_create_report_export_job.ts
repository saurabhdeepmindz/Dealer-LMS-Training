/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_report_export_job.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-005-BE-01
 * @story US-TEN03-005
 * @contract none
 * @slice 5  @action new  @kind migration  @phase 1
 */

/**
 * Class RTM: ST-TEN03-005-BE-01 | US-TEN03-005 | none | criteria none of its own (platform controls apply)
 * @class CreateReportExportJobMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateReportExportJobMigration {

  /**
   * @story US-TEN03-005  @contract none  @subtask ST-TEN03-005-BE-01
   * In plain words: create table report_export_job_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table report_export_job_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
  }

  /**
   * @story US-TEN03-005  @contract none  @subtask ST-TEN03-005-BE-01
   * In plain words: drop report_export_job_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop report_export_job_model in reverse order of creation (policy first, then table).
  }
}
