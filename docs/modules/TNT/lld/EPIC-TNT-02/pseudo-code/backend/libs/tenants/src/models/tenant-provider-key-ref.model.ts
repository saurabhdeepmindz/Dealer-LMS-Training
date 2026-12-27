/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/tenant-provider-key-ref.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-002-BE-09
 * @story US-TNT02-002
 * @contract none
 * @slice 2  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT02-002-BE-09 | US-TNT02-002 | none | criteria none of its own (platform controls apply)
 * @class TenantProviderKeyRef
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantProviderKeyRef {
  // TODO: LLD says: (model)
  // TODO: Table tenant_provider_key_ref: tenant_id, provider, secret_path, last_four, set_at
  // TODO: Rule: The key itself is in the secrets store; only the path and the last four characters are
  //       kept
}
