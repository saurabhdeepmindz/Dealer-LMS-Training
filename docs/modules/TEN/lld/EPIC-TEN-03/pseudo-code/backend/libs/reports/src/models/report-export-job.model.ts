/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/models/report-export-job.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-005-BE-02
 * @story US-TEN03-005
 * @contract none
 * @slice 5  @action new  @kind model  @phase 1
 */

/**
 * Class RTM: ST-TEN03-005-BE-02 | US-TEN03-005 | none | criteria none of its own (platform controls apply)
 * @class ReportExportJobModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReportExportJobModel {
  // TODO: LLD says: (table model)
  // TODO: Describe the record of this class; extend BaseModel so that every read goes through
  //       forTenant.
}
