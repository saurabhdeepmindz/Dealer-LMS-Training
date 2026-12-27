/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/dealer-coupon-setting.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-07
 * @story US-RWD01-003
 * @contract TBD-RWD01-05 (TBD-Future)
 * @slice 3  @action new  @kind policy
 */

/**
 * Class RTM: ST-RWD01-003-BE-07 | US-RWD01-003 | TBD-RWD01-05 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerCouponSettingPolicy
 * In plain words: Keeps the rule that a dealer may define coupons only when the tenant allows it.
 * @dependencies ProgrammeSettingsReaderPort.dealersMayDefineCoupons (ST-RWD01-003-BE-10); DealerCouponsOffException (ST-RWD01-003-BE-14)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerCouponSettingPolicy {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-05 (TBD-Future)  @subtask ST-RWD01-003-BE-07
   * In plain words: when the caller is a Dealer Administrator read ProgrammeSettingsReaderPort.dealersMayDefineCoupons for the tenant.
   * @dependencies ProgrammeSettingsReaderPort.dealersMayDefineCoupons (ST-RWD01-003-BE-10); DealerCouponsOffException (ST-RWD01-003-BE-14)
   */
  assertAllowed(): void {
    // TODO: 1 When the caller is a Dealer Administrator read
    //       ProgrammeSettingsReaderPort.dealersMayDefineCoupons for the tenant.
    // TODO: 2 When the answer is off, or the setting is not yet in the programme settings (P-2), throw
    //       DealerCouponsOffException (409 with the reason).
    // TODO: 3 A Tenant Administrator passes without the check.
  }
}
