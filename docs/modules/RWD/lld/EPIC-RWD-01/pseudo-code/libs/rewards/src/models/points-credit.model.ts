/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/points-credit.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-008-BE-03
 * @story US-RWD01-008
 * @contract TBD-RWD01-13, TBD-RWD01-14 (TBD-Future)
 * @slice 8  @action new  @kind model
 */

/**
 * Class RTM: ST-RWD01-008-BE-03 | US-RWD01-008 | TBD-RWD01-13, TBD-RWD01-14 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class PointsCreditModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PointsCreditModel {
  // TODO: Table points_credit: id, tenant_id, customer_id, tier, points, credit_key (unique), status
  //       (pending, done, failed), tries, next_try_at, last_try_at
  // TODO: Rule: Unique on credit key; the status has no personal data
}
