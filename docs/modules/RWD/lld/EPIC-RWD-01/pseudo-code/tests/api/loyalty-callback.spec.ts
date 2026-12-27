/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/loyalty-callback.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-010-BE-12
 * @story US-RWD01-010
 * @contract TBD-RWD01-16 (TBD-Future)
 * @slice 10  @action new  @kind test
 */

/**
 * Class RTM: ST-RWD01-010-BE-12 | US-RWD01-010 | TBD-RWD01-16 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class LoyaltyCallbackSpec
 * In plain words: Test of the callback: unsigned, old, repeated and user-typed address are refused.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LoyaltyCallbackSpec {

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-12
   * In plain words: send the callback with no signature and with a wrong one.
   * @dependencies none
   */
  assertUnsignedRefused(): void {
    // TODO: 1 Send the callback with no signature and with a wrong one.
    // TODO: 2 Expect 401 and no change to the credit.
  }

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-12
   * In plain words: send a validly signed callback with a timestamp 10 minutes old.
   * @dependencies none
   */
  assertOldRefused(): void {
    // TODO: 1 Send a validly signed callback with a timestamp 10 minutes old.
    // TODO: 2 Expect 401 and no change.
  }

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-12
   * In plain words: send the same signed callback twice.
   * @dependencies none
   */
  assertReplayRefused(): void {
    // TODO: 1 Send the same signed callback twice.
    // TODO: 2 Expect the first accepted and the second refused, the credit marked once.
  }

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-12
   * In plain words: put an address into the callback body and the query.
   * @dependencies none
   */
  assertUserAddressNeverFetched(): void {
    // TODO: 1 Put an address into the callback body and the query.
    // TODO: 2 Expect the outside-call stand-in to record no call to it.
  }
}
