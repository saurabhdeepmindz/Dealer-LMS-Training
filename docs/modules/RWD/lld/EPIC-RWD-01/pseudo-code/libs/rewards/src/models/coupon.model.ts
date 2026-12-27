/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/coupon.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-004-BE-03
 * @story US-RWD01-004
 * @contract TBD-RWD01-08 (TBD-Future)
 * @slice 4  @action new  @kind model
 */

/**
 * Class RTM: ST-RWD01-004-BE-03 | US-RWD01-004 | TBD-RWD01-08 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponModel {
  // TODO: Table coupon: id, tenant_id, customer_id, tier, definition_id, dealer_id (owner), code
  //       (unique), issued_at, expires_at, state
  // TODO: Rule: Unique on tenant, customer and tier; code unique across the platform
}
