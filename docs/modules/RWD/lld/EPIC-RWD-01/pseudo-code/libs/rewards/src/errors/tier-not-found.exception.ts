/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/tier-not-found.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-001-BE-08
 * @story US-RWD01-001
 * @contract TBD-RWD01-02 (TBD-Future)
 * @slice 1  @action new  @kind exception
 */

/**
 * Class RTM: ST-RWD01-001-BE-08 | US-RWD01-001 | TBD-RWD01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TierNotFoundException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TierNotFoundException {

  /**
   * @story US-RWD01-001  @contract TBD-RWD01-02 (TBD-Future)  @subtask ST-RWD01-001-BE-08
   * In plain words: raised when: Tier is not 1 to 3 or is another tenant's. What the caller gets: 404, nothing changed.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: Tier is not 1 to 3 or is another tenant's. What the caller gets: 404, nothing
    //       changed.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
