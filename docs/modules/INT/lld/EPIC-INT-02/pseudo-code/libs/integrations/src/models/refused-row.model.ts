/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/models/refused-row.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-009-BE-14
 * @story US-INT02-009
 * @contract none
 * @slice 9  @action BaseModel  @kind model
 */

/**
 * Class RTM: ST-INT02-009-BE-14 | US-INT02-009 | none | criteria none of its own (platform controls apply)
 * @class RefusedRow
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RefusedRow {
  // TODO: Table refused_row: id, tenant_id, import_id, row_number, customer_id, field, reason,
  //       name_masked, phone_masked
  // TODO: Rule: Written masked; read page by page
}
