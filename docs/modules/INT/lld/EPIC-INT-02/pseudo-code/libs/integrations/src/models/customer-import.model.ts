/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/models/customer-import.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-09
 * @story US-INT02-008
 * @contract none
 * @slice 8  @action BaseModel  @kind model
 */

/**
 * Class RTM: ST-INT02-008-BE-09 | US-INT02-008 | none | criteria none of its own (platform controls apply)
 * @class CustomerImport
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies CustomerImportStatePolicy (ST-INT02-008-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerImport {
  // TODO: Table customer_import: id, tenant_id, layout_id, file_ref, file_name, checksum, job_ref
  //       (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running, finished,
  //       failed), added, updated, refused, started_at, ended_at
  // TODO: Rule: State changes only through CustomerImportStatePolicy; the stored file is deleted after
  //       30 days (P-10 of the epic)
}
