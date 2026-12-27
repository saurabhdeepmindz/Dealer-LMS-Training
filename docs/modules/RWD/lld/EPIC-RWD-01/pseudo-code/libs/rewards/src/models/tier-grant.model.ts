/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/tier-grant.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-002-BE-07
 * @story US-RWD01-002
 * @contract TBD-RWD01-03 (TBD-Future)
 * @slice 2  @action new  @kind model
 */

/**
 * Class RTM: ST-RWD01-002-BE-07 | US-RWD01-002 | TBD-RWD01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TierGrantModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TierGrantModel {
  // TODO: Table tier_grant: id, tenant_id, customer_id, tier, earned_at, reward_type, value,
  //       validity_days (copied at earning)
  // TODO: Rule: Unique on tenant, customer and tier; never updated
}
