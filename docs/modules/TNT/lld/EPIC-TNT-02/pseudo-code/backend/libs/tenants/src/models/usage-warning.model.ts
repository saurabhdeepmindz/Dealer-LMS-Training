/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/usage-warning.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-005-BE-04
 * @story US-TNT02-005
 * @contract none
 * @slice 5  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT02-005-BE-04 | US-TNT02-005 | none | criteria none of its own (platform controls apply)
 * @class UsageWarning
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UsageWarning {
  // TODO: LLD says: (model)
  // TODO: Table usage_warning: tenant_id, capability, month, raised_at, sent_at
  // TODO: Rule: One per tenant, capability and month
}
