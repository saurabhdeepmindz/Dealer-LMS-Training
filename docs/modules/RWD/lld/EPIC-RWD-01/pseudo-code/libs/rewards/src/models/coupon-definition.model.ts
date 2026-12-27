/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/coupon-definition.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-12
 * @story US-RWD01-003
 * @contract TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future)
 * @slice 3  @action new  @kind model
 */

/**
 * Class RTM: ST-RWD01-003-BE-12 | US-RWD01-003 | TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponDefinitionModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponDefinitionModel {
  // TODO: Table coupon_definition: id, tenant_id, dealer_id (empty for the tenant), name, type, value,
  //       validity_days, issue_limit, issued_count, tier, active
  // TODO: Rule: Dealer column makes the dealer filter apply
}
