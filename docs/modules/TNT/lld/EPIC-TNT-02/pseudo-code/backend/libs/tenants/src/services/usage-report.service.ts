/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/usage-report.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-006-BE-04
 * @story US-TNT02-006
 * @contract none
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT02-006-BE-04 | US-TNT02-006 | none | criteria AC-SEC-TNT02-46-06, AC-SEC-TNT02-46-02
 * @class UsageReportService
 * @owasp A04 AC-SEC-TNT02-46-06
 * Control (A04): A page size above the maximum or an unknown sort name is refused [Reuse SortFilterWhitelist, RequestLimitsPolicy (LLD-EPIC-PLT-01)]
 * In plain words: Builds usage against limits.
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); TenantStateReader.listPage (other epic or framework); MonthlyCountRepository.listForMonth (ST-TNT02-004-BE-05); TenantLimitRepository.listForTenants (ST-TNT02-003-BE-06); UsageStateCalculator.percent (ST-TNT02-006-BE-05); MonthlyCountRepository (ST-TNT02-004-BE-05); TenantLimitService.read (ST-TNT02-003-BE-03); UsageStateCalculator (ST-TNT02-006-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UsageReportService {

  /**
   * @story US-TNT02-006  @contract none  @subtask ST-TNT02-006-BE-04
   * In plain words: SortFilterWhitelist.assertSort and assertFilter; RequestLimitsPolicy.assertWithin(pageSize): an unknown sort or a page above the maximum is refused.
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); TenantStateReader.listPage (other epic or framework); MonthlyCountRepository.listForMonth (ST-TNT02-004-BE-05); TenantLimitRepository.listForTenants (ST-TNT02-003-BE-06); UsageStateCalculator.percent (ST-TNT02-006-BE-05)
   */
  listAll(): void {
    // TODO: 1 SortFilterWhitelist.assertSort and assertFilter;
    //       RequestLimitsPolicy.assertWithin(pageSize): an unknown sort or a page above the maximum is
    //       refused.
    // TODO: 2 Read the tenants of the page (TenantStateReader.listPage) with their counts and limits.
    // TODO: 3 UsageStateCalculator gives percent, over-80, over-100 and 'no limit set'; count the
    //       tenants over 80 percent.
    // TODO: 4 Return the page with the cursor.
  }

  /**
   * @story US-TNT02-006  @contract none  @subtask ST-TNT02-006-BE-04
   * In plain words: returns counts and limits of one tenant for a month
   * @dependencies MonthlyCountRepository (ST-TNT02-004-BE-05); TenantLimitService.read (ST-TNT02-003-BE-03); UsageStateCalculator (ST-TNT02-006-BE-05)
   */
  forTenant(): void {
    // TODO: Read the month's counts (MonthlyCountRepository) and the limits (TenantLimitService.read)
    //       for the tenant from the session or the caller; add percent and state from UsageStateCalculator.
  }
}
