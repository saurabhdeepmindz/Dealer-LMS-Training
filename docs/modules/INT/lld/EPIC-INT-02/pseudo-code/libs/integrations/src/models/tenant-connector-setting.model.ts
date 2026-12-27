/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/models/tenant-connector-setting.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-002-BE-02
 * @story US-INT02-002
 * @contract none
 * @slice 2  @action BaseModel  @kind model
 */

/**
 * Class RTM: ST-INT02-002-BE-02 | US-INT02-002 | none | criteria none of its own (platform controls apply)
 * @class TenantConnectorSetting
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantConnectorSetting {
  // TODO: Table tenant_connector_setting: id, tenant_id, kind, provider_key, settings (json of
  //       non-secret values), secret_refs (json: name to reference), updated_by, updated_at,
  //       last_test_result, last_test_at
  // TODO: Rule: One row per tenant and kind (unique); secrets are never stored here
}
