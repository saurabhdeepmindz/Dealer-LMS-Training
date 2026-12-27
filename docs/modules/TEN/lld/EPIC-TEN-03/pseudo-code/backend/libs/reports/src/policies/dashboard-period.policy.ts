/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/policies/dashboard-period.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-001-BE-02
 * @story US-TEN03-001
 * @contract none
 * @slice 1  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN03-001-BE-02 | US-TEN03-001 | none | criteria AC-SEC-TEN03-26-02
 * @class DashboardPeriodPolicy
 * @owasp A03 AC-SEC-TEN03-26-02
 * Control (A03): A period, dealer, group or city value that is wrong or not on the allowed list is refused with the standard error [Reuse SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform calculates the dashboard figures for one tenant (phase 1)) in one small place, so that the services stay short. In short: refuse a period, group, city or dealer value that is not on the allowed list (SortFilterWhitelist.assertFilter; the periods are today, last 7 days, last 30 days, programme to date; ...
 * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); DealerGroupPolicy.groupsOf (other epic or framework); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DashboardPeriodPolicy {

  /**
   * @story US-TEN03-001  @contract none  @subtask ST-TEN03-001-BE-02
   * In plain words: turns a period name into dates
   * @dependencies none
   */
  resolve(): void {
    // TODO: 1 Map the name to a start and an end date in the programme time zone; programme to date
    //       starts at the first registration of the tenant.
    // TODO: 2 An unknown name is refused before this point by assertFilters; the end date is never
    //       later than now.
  }

  /**
   * @story US-TEN03-001  @contract none  @subtask ST-TEN03-001-BE-02
   * In plain words: refuse a period, group, city or dealer value that is not on the allowed list (SortFilterWhitelist.assertFilter; the periods are today, last 7 days, last 30 days, programme to date; ...
   * @dependencies SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); DealerGroupPolicy.groupsOf (other epic or framework); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
   */
  assertFilters(): void {
    // TODO: Refuse a period, group, city or dealer value that is not on the allowed list
    //       (SortFilterWhitelist.assertFilter; the periods are today, last 7 days, last 30 days, programme
    //       to date; groups from DealerGroupPolicy.groupsOf; cities and dealers of the tenant) with the
    //       standard error
  }
}
