/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/constants/dashboard-fields.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-001-BE-01
 * @story US-TEN03-001
 * @contract none
 * @slice 1  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN03-001-BE-01 | US-TEN03-001 | none | criteria none of its own (platform controls apply)
 * @class DashboardFields
 * In plain words: Allowed values of the dashboard filters (API-RES-01).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DashboardFields {

  /**
   * @story US-TEN03-001  @contract none  @subtask ST-TEN03-001-BE-01
   * In plain words: lists the periods
   * @dependencies none
   */
  periods(): void {
    // TODO: Return: today, last 7 days, last 30 days, programme to date (the default).
  }

  /**
   * @story US-TEN03-001  @contract none  @subtask ST-TEN03-001-BE-01
   * In plain words: lists the groups
   * @dependencies none
   */
  groups(): void {
    // TODO: Return the groups through DealerGroupPolicy.groupsOf of LLD-EPIC-TEN-02 (point P-1).
  }

  /**
   * @story US-TEN03-001  @contract none  @subtask ST-TEN03-001-BE-01
   * In plain words: lists the cities
   * @dependencies none
   */
  cities(): void {
    // TODO: Return the cities of the dealers of the tenant, read through the dealer table with the
    //       tenant filter (point P-1).
  }
}
