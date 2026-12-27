/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/tier-grant-atomic.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-002-BE-12
 * @story US-RWD01-002
 * @contract TBD-RWD01-03 (TBD-Future)
 * @slice 2  @action new  @kind test
 */

/**
 * Class RTM: ST-RWD01-002-BE-12 | US-RWD01-002 | TBD-RWD01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TierGrantAtomicSpec
 * In plain words: Test that a grant, its coupon and its credit request are one unit and repeat safely.
 * @dependencies CouponIssueService.issue (ST-RWD01-004-BE-01); RewardTierGrantService.grant (ST-RWD01-002-BE-01); GrantFailedException (ST-RWD01-002-BE-10); TierNotEarnedException (ST-RWD01-002-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TierGrantAtomicSpec {

  /**
   * @story US-RWD01-002  @contract TBD-RWD01-03 (TBD-Future)  @subtask ST-RWD01-002-BE-12
   * In plain words: seed a customer who earned tier 1; make CouponIssueService.issue fail once (failNext on the stand-in).
   * @dependencies CouponIssueService.issue (ST-RWD01-004-BE-01); RewardTierGrantService.grant (ST-RWD01-002-BE-01); GrantFailedException (ST-RWD01-002-BE-10)
   */
  assertAllOrNothing(): void {
    // TODO: 1 Seed a customer who earned tier 1; make CouponIssueService.issue fail once (failNext on
    //       the stand-in).
    // TODO: 2 Call RewardTierGrantService.grant; expect GrantFailedException and no row in tier_grant,
    //       coupon or points_credit.
  }

  /**
   * @story US-RWD01-002  @contract TBD-RWD01-03 (TBD-Future)  @subtask ST-RWD01-002-BE-12
   * In plain words: call grant twice for the same customer and tier, and send the same event key twice to the processor.
   * @dependencies none
   */
  assertRepeatNoSecondEffect(): void {
    // TODO: 1 Call grant twice for the same customer and tier, and send the same event key twice to
    //       the processor.
    // TODO: 2 Expect one tier_grant row, one coupon and one points credit; the second call returns the
    //       first result.
  }

  /**
   * @story US-RWD01-002  @contract TBD-RWD01-03 (TBD-Future)  @subtask ST-RWD01-002-BE-12
   * In plain words: seed a customer who finished only Awareness; call grant for tier 2.
   * @dependencies TierNotEarnedException (ST-RWD01-002-BE-09)
   */
  assertNotEarnedNothingCreated(): void {
    // TODO: 1 Seed a customer who finished only Awareness; call grant for tier 2.
    // TODO: 2 Expect TierNotEarnedException, one audit entry for the refusal and no row in tier_grant,
    //       coupon or points_credit.
  }
}
