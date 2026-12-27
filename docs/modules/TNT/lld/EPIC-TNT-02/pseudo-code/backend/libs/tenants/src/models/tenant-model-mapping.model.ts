/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/tenant-model-mapping.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-002-BE-08
 * @story US-TNT02-002
 * @contract none
 * @slice 2  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT02-002-BE-08 | US-TNT02-002 | none | criteria none of its own (platform controls apply)
 * @class TenantModelMapping
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantModelMapping {
  // TODO: LLD says: (model)
  // TODO: Table tenant_model_mapping: tenant_id, mode (default, own), parts, fallback_mode, version
  // TODO: Rule: Own parts cleared when mode is default
}
