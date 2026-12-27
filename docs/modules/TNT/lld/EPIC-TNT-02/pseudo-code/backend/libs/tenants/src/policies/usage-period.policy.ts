/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/policies/usage-period.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-007-BE-04
 * @story US-TNT02-007
 * @contract none
 * @slice 7  @action new  @kind policy
 */

/**
 * Class RTM: ST-TNT02-007-BE-04 | US-TNT02-007 | none | criteria none of its own (platform controls apply)
 * @class UsagePeriodPolicy
 * In plain words: Turns a period word into a month and a reset date.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UsagePeriodPolicy {

  /**
   * @story US-TNT02-007  @contract none  @subtask ST-TNT02-007-BE-04
   * In plain words: returns the month asked for
   * @dependencies none
   */
  resolve(): void {
    // TODO: Accept 'this' or 'last' only (anything else is refused by the whitelist); return the first
    //       day of that month in the platform time zone (suggested UTC, to confirm).
  }

  /**
   * @story US-TNT02-007  @contract none  @subtask ST-TNT02-007-BE-04
   * In plain words: returns the date the counters start again
   * @dependencies none
   */
  resetDate(): void {
    // TODO: Return the first day of the next month at 00:00 in the same time zone; the tenant page
    //       shows it with a reached limit.
  }
}
