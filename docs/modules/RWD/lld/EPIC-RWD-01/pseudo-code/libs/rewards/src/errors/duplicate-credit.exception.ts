/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/duplicate-credit.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-008-BE-10
 * @story US-RWD01-008
 * @contract TBD-RWD01-13 (TBD-Future)
 * @slice 8  @action new  @kind exception
 */

/**
 * Class RTM: ST-RWD01-008-BE-10 | US-RWD01-008 | TBD-RWD01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DuplicateCreditException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DuplicateCreditException {

  /**
   * @story US-RWD01-008  @contract TBD-RWD01-13 (TBD-Future)  @subtask ST-RWD01-008-BE-10
   * In plain words: raised when: Credit key exists. What the caller gets: Return the first credit.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: Credit key exists. What the caller gets: Return the first credit.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
