/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/config/loyalty-settings.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-009-BE-03
 * @story US-RWD01-009
 * @contract TBD-RWD01-15 (TBD-Future)
 * @slice 9  @action new  @kind config
 */

/**
 * Class RTM: ST-RWD01-009-BE-03 | US-RWD01-009 | TBD-RWD01-15 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class LoyaltySettings
 * In plain words: The numbers of the retry of a points credit.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LoyaltySettings {

  /**
   * @story US-RWD01-009  @contract TBD-RWD01-15 (TBD-Future)  @subtask ST-RWD01-009-BE-03
   * In plain words: return 5 tries (from the story; not settled, D-19).
   * @dependencies none
   */
  maxTries(): void {
    // TODO: Return 5 tries (from the story; not settled, D-19).
  }

  /**
   * @story US-RWD01-009  @contract TBD-RWD01-15 (TBD-Future)  @subtask ST-RWD01-009-BE-03
   * In plain words: return 10 seconds as the time limit of one call to the loyalty programme (suggested).
   * @dependencies none
   */
  callTimeout(): void {
    // TODO: Return 10 seconds as the time limit of one call to the loyalty programme (suggested).
  }
}
