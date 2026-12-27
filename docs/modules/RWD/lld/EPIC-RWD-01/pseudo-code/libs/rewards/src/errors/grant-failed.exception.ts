/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/grant-failed.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-002-BE-10
 * @story US-RWD01-002
 * @contract TBD-RWD01-03 (TBD-Future)
 * @slice 2  @action new  @kind exception
 */

/**
 * Class RTM: ST-RWD01-002-BE-10 | US-RWD01-002 | TBD-RWD01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class GrantFailedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class GrantFailedException {

  /**
   * @story US-RWD01-002  @contract TBD-RWD01-03 (TBD-Future)  @subtask ST-RWD01-002-BE-10
   * In plain words: raised when: A step of the transaction failed. What the caller gets: Roll back everything, retry later.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: A step of the transaction failed. What the caller gets: Roll back everything,
    //       retry later.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
