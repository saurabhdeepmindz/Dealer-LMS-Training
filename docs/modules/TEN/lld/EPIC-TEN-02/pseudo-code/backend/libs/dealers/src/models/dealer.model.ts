/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/models/dealer.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-001-BE-02
 * @story US-TEN02-001
 * @contract none
 * @slice 1  @action new  @kind model  @phase 1
 */

/**
 * Class RTM: ST-TEN02-001-BE-02 | US-TEN02-001 | none | criteria none of its own (platform controls apply)
 * @class DealerModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerModel {
  // TODO: LLD says: (table model)
  // TODO: Describe the record of this class; extend BaseModel so that every read goes through
  //       forTenant.
}
