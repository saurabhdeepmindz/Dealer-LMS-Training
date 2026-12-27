/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/models/api-key.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-005-BE-02
 * @story US-INT01-005
 * @contract none
 * @slice 5  @action BaseModel  @kind model
 */

/**
 * Class RTM: ST-INT01-005-BE-02 | US-INT01-005 | none | criteria none of its own (platform controls apply)
 * @class ApiKey
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKey {
  // TODO: Table api_key: id, tenant_id, name, key_hash, key_end, allowed_actions (json),
  //       rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at
  // TODO: Rule: Unique on key_hash; the key itself is never stored; a revoked key never goes back to
  //       active
}
