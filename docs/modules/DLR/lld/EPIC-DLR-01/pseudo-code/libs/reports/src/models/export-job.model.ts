/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/models/export-job.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-003-BE-09
 * @story US-DLR01-003
 * @contract TBD-DLR01-03, TBD-DLR01-04 (TBD-Future)
 * @slice 3  @action new  @kind model
 */

/**
 * Class RTM: ST-DLR01-003-BE-09 | US-DLR01-003 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ExportJobModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ExportJobModel {
  // TODO: Table export_job: id, tenant_id, dealer_id, requester_id, filter, job_id, status, file_ref,
  //       expires_at
  // TODO: Rule: Read only by its requester (dealer and user)
}
