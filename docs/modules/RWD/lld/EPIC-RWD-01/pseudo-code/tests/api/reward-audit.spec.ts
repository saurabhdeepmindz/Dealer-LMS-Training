/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/reward-audit.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-011-BE-03
 * @story US-RWD01-011
 * @contract none
 * @slice 11  @action new  @kind test
 */

/**
 * Class RTM: ST-RWD01-011-BE-03 | US-RWD01-011 | none | criteria none of its own (platform controls apply)
 * @class RewardAuditSpec
 * In plain words: Test that every event is written and that code and identifier are masked.
 * @dependencies RewardAuditEvents (ST-RWD01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RewardAuditSpec {

  /**
   * @story US-RWD01-011  @contract none  @subtask ST-RWD01-011-BE-03
   * In plain words: for each name in RewardAuditEvents run the action that raises it.
   * @dependencies RewardAuditEvents (ST-RWD01-011-BE-02)
   */
  assertEveryEventWritten(): void {
    // TODO: 1 For each name in RewardAuditEvents run the action that raises it.
    // TODO: 2 Expect exactly one audit entry for each, with who, tenant, object, result and time.
  }

  /**
   * @story US-RWD01-011  @contract none  @subtask ST-RWD01-011-BE-03
   * In plain words: redeem a coupon and send a credit; read the audit entries.
   * @dependencies none
   */
  assertCodeAndIdentifierMasked(): void {
    // TODO: 1 Redeem a coupon and send a credit; read the audit entries.
    // TODO: 2 Expect the code and the loyalty identifier masked (last four characters only).
  }
}
