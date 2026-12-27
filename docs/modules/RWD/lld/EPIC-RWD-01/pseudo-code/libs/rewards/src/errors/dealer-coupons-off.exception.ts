/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/dealer-coupons-off.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-14
 * @story US-RWD01-003
 * @contract TBD-RWD01-05 (TBD-Future)
 * @slice 3  @action new  @kind exception
 */

/**
 * Class RTM: ST-RWD01-003-BE-14 | US-RWD01-003 | TBD-RWD01-05 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerCouponsOffException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerCouponsOffException {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-05 (TBD-Future)  @subtask ST-RWD01-003-BE-14
   * In plain words: raised when: Setting is off. What the caller gets: 409 with the reason.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: Setting is off. What the caller gets: 409 with the reason.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
