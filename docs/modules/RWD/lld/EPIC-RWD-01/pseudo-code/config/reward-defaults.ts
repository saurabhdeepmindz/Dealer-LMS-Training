/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/config/reward-defaults.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-001-BE-09
 * @story US-RWD01-001
 * @contract TBD-RWD01-02 (TBD-Future)
 * @slice 1  @action new  @kind config
 */

/**
 * Class RTM: ST-RWD01-001-BE-09 | US-RWD01-001 | TBD-RWD01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class RewardDefaults
 * In plain words: The platform defaults that are used only when a tenant leaves a value empty.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RewardDefaults {

  /**
   * @story US-RWD01-001  @contract TBD-RWD01-02 (TBD-Future)  @subtask ST-RWD01-001-BE-09
   * In plain words: return 90 (suggested; the number is the default of the story, D-19 not settled). It is read only when the Tenant Administrator typed no validity; it is never an offer.
   * @dependencies none
   */
  validityDays(): void {
    // TODO: Return 90 (suggested; the number is the default of the story, D-19 not settled). It is
    //       read only when the Tenant Administrator typed no validity; it is never an offer.
  }

  /**
   * @story US-RWD01-001  @contract TBD-RWD01-02 (TBD-Future)  @subtask ST-RWD01-001-BE-09
   * In plain words: return 3: the number of tiers is fixed by the platform; no route can add a fourth.
   * @dependencies none
   */
  tierCount(): void {
    // TODO: Return 3: the number of tiers is fixed by the platform; no route can add a fourth.
  }
}
