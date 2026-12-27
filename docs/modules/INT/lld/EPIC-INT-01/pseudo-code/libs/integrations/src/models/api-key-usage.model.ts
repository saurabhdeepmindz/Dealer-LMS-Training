/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/models/api-key-usage.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-008-BE-06
 * @story US-INT01-008
 * @contract none
 * @slice 8  @action BaseModel  @kind model
 */

/**
 * Class RTM: ST-INT01-008-BE-06 | US-INT01-008 | none | criteria none of its own (platform controls apply)
 * @class ApiKeyUsage
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyUsage {
  // TODO: Table api_key_usage: key_id, tenant_id, day, calls, refused
  // TODO: Rule: One row per key and day; counters raised on every call
}
