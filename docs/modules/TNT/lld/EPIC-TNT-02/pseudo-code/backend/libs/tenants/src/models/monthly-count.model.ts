/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/monthly-count.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-004-BE-07
 * @story US-TNT02-004
 * @contract none
 * @slice 4  @action new  @kind model
 */

/**
 * Class RTM: ST-TNT02-004-BE-07 | US-TNT02-004 | none | criteria none of its own (platform controls apply)
 * @class MonthlyCount
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MonthlyCount {
  // TODO: LLD says: (model)
  // TODO: Table monthly_count: tenant_id, month, capability, amount, updated_at
  // TODO: Rule: Rebuilt by the roll-up; running twice gives the same numbers
}
