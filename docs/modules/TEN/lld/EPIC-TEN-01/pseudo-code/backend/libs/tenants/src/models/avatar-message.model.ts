/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/models/avatar-message.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-004-BE-03
 * @story US-TEN01-004
 * @contract none
 * @slice 4  @action new  @kind model  @phase 1
 */

/**
 * Class RTM: ST-TEN01-004-BE-03 | US-TEN01-004 | none | criteria none of its own (platform controls apply)
 * @class AvatarMessageModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AvatarMessageModel {
  // TODO: LLD says: (table model)
  // TODO: Describe the record of this class; extend BaseModel so that every read goes through
  //       forTenant.
}
