/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/redemption.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-007-BE-05
 * @story US-RWD01-007
 * @contract TBD-RWD01-12 (TBD-Future)
 * @slice 7  @action new  @kind model
 */

/**
 * Class RTM: ST-RWD01-007-BE-05 | US-RWD01-007 | TBD-RWD01-12 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class RedemptionModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RedemptionModel {
  // TODO: Table redemption: id, tenant_id, coupon_id, dealer_id, staff_id, redeemed_at
  // TODO: Rule: Unique on coupon
}
