/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/report-period.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-001-BE-05
 * @story US-DLR01-001
 * @contract TBD-DLR01-01 (TBD-Future)
 * @slice 1  @action new  @kind policy
 */

/**
 * Class RTM: ST-DLR01-001-BE-05 | US-DLR01-001 | TBD-DLR01-01 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ReportPeriodPolicy
 * In plain words: Keeps the rules of the report period in one place.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReportPeriodPolicy {

  /**
   * @story US-DLR01-001  @contract TBD-DLR01-01 (TBD-Future)  @subtask ST-DLR01-001-BE-05
   * In plain words: accept period this_month, last_month or custom; for the first two work the first and last day from the shared day helper in the tenant's time zone.
   * @dependencies none
   */
  parse(): void {
    // TODO: 1 Accept period this_month, last_month or custom; for the first two work the first and
    //       last day from the shared day helper in the tenant's time zone.
    // TODO: 2 For custom require from and to as dates, from not after to, and at most 366 days between
    //       them; both days are included (the last day counts to 23:59:59).
    // TODO: 3 Return the first and last day; any other value is refused 422 naming the field (period,
    //       from or to) and nothing is counted.
  }
}
