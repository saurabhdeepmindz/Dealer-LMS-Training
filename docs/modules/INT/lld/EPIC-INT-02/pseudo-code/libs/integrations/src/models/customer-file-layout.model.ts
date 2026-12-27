/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/models/customer-file-layout.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-007-BE-05
 * @story US-INT02-007
 * @contract none
 * @slice 7  @action BaseModel  @kind model
 */

/**
 * Class RTM: ST-INT02-007-BE-05 | US-INT02-007 | none | criteria none of its own (platform controls apply)
 * @class CustomerFileLayout
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerFileLayout {
  // TODO: Table customer_file_layout: id, tenant_id, columns (json: name, header, required), format,
  //       updated_at
  // TODO: Rule: One own layout per tenant; the default is the template file, not a row
}
