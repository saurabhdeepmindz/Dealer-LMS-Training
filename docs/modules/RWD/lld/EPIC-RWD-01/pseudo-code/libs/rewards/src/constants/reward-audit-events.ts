/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/constants/reward-audit-events.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-011-BE-02
 * @story US-RWD01-011
 * @contract none
 * @slice 11  @action new  @kind service
 */

/**
 * Class RTM: ST-RWD01-011-BE-02 | US-RWD01-011 | none | criteria none of its own (platform controls apply)
 * @class RewardAuditEvents
 * In plain words: The event names this epic writes to the audit log.
 * @dependencies AuditWriter (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RewardAuditEvents {
  // TODO: Declare: tier.created, tier.changed, tier.granted, coupon.defined, coupon.changed,
  //       coupon.issued, coupon.redeemed, coupon.refused, credit.sent, credit.retried, credit.done,
  //       credit.failed.
  // TODO: AuditWriter accepts only a name from this list; an unknown name is a defect.
}
