/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/not-genuine.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-006-BE-10
 * @story US-RWD01-006
 * @contract TBD-RWD01-11 (TBD-Future)
 * @slice 6  @action new  @kind exception
 */

/**
 * Class RTM: ST-RWD01-006-BE-10 | US-RWD01-006 | TBD-RWD01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class NotGenuineException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NotGenuineException {

  /**
   * @story US-RWD01-006  @contract TBD-RWD01-11 (TBD-Future)  @subtask ST-RWD01-006-BE-10
   * In plain words: raised when: Signature fails. What the caller gets: Answer 'not valid', nothing changed.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: Signature fails. What the caller gets: Answer 'not valid', nothing changed.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
