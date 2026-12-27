/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/loyalty/src/ports/loyalty.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-010-BE-01
 * @story US-RWD01-010
 * @contract TBD-RWD01-16 (TBD-Future)
 * @slice 10  @action new  @kind port
 */

/**
 * Class RTM: ST-RWD01-010-BE-01 | US-RWD01-010 | TBD-RWD01-16 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class LoyaltyPort
 * In plain words: The one door through which this epic reaches a loyalty programme; another programme is a new adapter.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface LoyaltyPort {

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-01
   * In plain words: input: a request with loyalty identifier, points and credit key. Answer: applied, pending or failed, with a safe reason.
   * @dependencies none
   */
  // TODO: 1 Input: a request with loyalty identifier, points and credit key. Answer: applied, pending
  //       or failed, with a safe reason.
  // TODO: 2 The same credit key sent again must have no second effect at the programme; a timeout is
  //       pending, never failed.
  credit(): unknown;

  /**
   * @story US-RWD01-010  @contract TBD-RWD01-16 (TBD-Future)  @subtask ST-RWD01-010-BE-01
   * In plain words: input: a credit key. Answer: applied, pending or unknown.
   * @dependencies none
   */
  // TODO: 1 Input: a credit key. Answer: applied, pending or unknown.
  // TODO: 2 Used by the retry when a callback was not received.
  statusOf(): unknown;
}
