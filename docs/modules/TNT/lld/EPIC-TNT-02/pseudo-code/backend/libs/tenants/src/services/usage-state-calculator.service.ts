/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/usage-state-calculator.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-006-BE-05
 * @story US-TNT02-006
 * @contract none
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT02-006-BE-05 | US-TNT02-006 | none | criteria none of its own (platform controls apply)
 * @class UsageStateCalculator
 * In plain words: Percent, amount left and state of a count against a limit.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UsageStateCalculator {

  /**
   * @story US-TNT02-006  @contract none  @subtask ST-TNT02-006-BE-05
   * In plain words: returns within, over 80 or reached
   * @dependencies none
   */
  stateOf(): void {
    // TODO: No limit gives 'no limit set'; percent below 80 gives within; 80 up to below 100 gives
    //       over 80; 100 or more gives reached.
  }

  /**
   * @story US-TNT02-006  @contract none  @subtask ST-TNT02-006-BE-05
   * In plain words: returns the percent used
   * @dependencies none
   */
  percent(): void {
    // TODO: Count divided by limit times 100, rounded down to a whole number; a limit of 0 counts as
    //       reached when the count is 0 or more (to confirm).
  }
}
