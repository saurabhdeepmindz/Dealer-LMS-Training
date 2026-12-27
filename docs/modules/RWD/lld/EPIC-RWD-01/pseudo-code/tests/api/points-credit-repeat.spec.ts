/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/points-credit-repeat.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-009-BE-04
 * @story US-RWD01-009
 * @contract TBD-RWD01-15 (TBD-Future)
 * @slice 9  @action new  @kind test
 */

/**
 * Class RTM: ST-RWD01-009-BE-04 | US-RWD01-009 | TBD-RWD01-15 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class PointsCreditRepeatSpec
 * In plain words: Test of the retry: sent twice credited once, timeout keeps pending, limit marks failed.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PointsCreditRepeatSpec {

  /**
   * @story US-RWD01-009  @contract TBD-RWD01-15 (TBD-Future)  @subtask ST-RWD01-009-BE-04
   * In plain words: send the same credit key twice through the stand-in loyalty programme (the answer of the first is lost).
   * @dependencies none
   */
  assertSentTwiceCreditedOnce(): void {
    // TODO: 1 Send the same credit key twice through the stand-in loyalty programme (the answer of the
    //       first is lost).
    // TODO: 2 Expect points applied once and the credit marked done.
  }

  /**
   * @story US-RWD01-009  @contract TBD-RWD01-15 (TBD-Future)  @subtask ST-RWD01-009-BE-04
   * In plain words: make the call time out (answerLate).
   * @dependencies none
   */
  assertTimeoutKeepsPending(): void {
    // TODO: 1 Make the call time out (answerLate).
    // TODO: 2 Expect status pending, tries 1 and a later next_try_at.
  }

  /**
   * @story US-RWD01-009  @contract TBD-RWD01-15 (TBD-Future)  @subtask ST-RWD01-009-BE-04
   * In plain words: fail five calls in a row.
   * @dependencies none
   */
  assertLimitMarksFailed(): void {
    // TODO: 1 Fail five calls in a row.
    // TODO: 2 Expect status failed, one notice to the Tenant Administrator and no further send.
  }
}
