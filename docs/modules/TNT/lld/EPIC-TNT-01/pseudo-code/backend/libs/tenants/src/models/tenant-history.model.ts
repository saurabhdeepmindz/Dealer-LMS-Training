/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/models/tenant-history.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-11
 * @story US-TNT01-002
 * @contract none
 * @slice 2  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT01-002-BE-11 | US-TNT01-002 | none | criteria none of its own (platform controls apply)
 * @class TenantHistory
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies HmacSigner (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantHistory {
  // TODO: LLD says: (model, platform-owned, append only)
  // TODO: Table tenant_history: id, tenant_id (key), change, from_state, to_state, by_user, reason,
  //       at, prev_hash, hash
  // TODO: Rule: Append only; every row chained to the one before with HmacSigner
}
