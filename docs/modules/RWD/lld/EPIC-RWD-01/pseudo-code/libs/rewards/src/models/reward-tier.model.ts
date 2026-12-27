/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/reward-tier.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-001-BE-05
 * @story US-RWD01-001
 * @contract TBD-RWD01-01, TBD-RWD01-02 (TBD-Future)
 * @slice 1  @action new  @kind model
 */

/**
 * Class RTM: ST-RWD01-001-BE-05 | US-RWD01-001 | TBD-RWD01-01, TBD-RWD01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class RewardTierModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RewardTierModel {
  // TODO: Table reward_tier: id, tenant_id, tier (1 to 3), reward_type, value, validity_days,
  //       funding_note, description (type other), updated_at
  // TODO: Rule: Unique on tenant and tier; exactly three tiers
}
