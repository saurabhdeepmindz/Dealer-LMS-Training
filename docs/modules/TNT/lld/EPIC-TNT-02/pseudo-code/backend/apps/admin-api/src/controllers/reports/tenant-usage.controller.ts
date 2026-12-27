/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/controllers/reports/tenant-usage.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-007-BE-01
 * @story US-TNT02-007
 * @contract API-RES-06
 * @slice 7  @action new  @kind controller
 */

/**
 * Class RTM: ST-TNT02-007-BE-01 | US-TNT02-007 | API-RES-06 | criteria AC-SEC-TNT02-38-01, AC-SEC-TNT02-38-02
 * @class TenantUsageController
 * @owasp A01 AC-SEC-TNT02-38-01
 * @owasp A01 AC-SEC-TNT02-38-02
 * Control (A01): A changed tenant id in the request has no effect: only the caller's tenant is read or changed [Reuse TenantContext (LLD-EPIC-PLT-01)]
 * Control (A01): A caller who is not a Tenant Administrator or Platform Administrator is refused and logged [Reuse RouteGuard, RbacMatrix (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-RES-06. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); UsagePeriodPolicy.resolve (ST-TNT02-007-BE-04); UsageReportService.forTenant (ST-TNT02-006-BE-04); UsageStateCalculator.stateOf (ST-TNT02-006-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantUsageController {

  /**
   * @story US-TNT02-007  @contract API-RES-06  @subtask ST-TNT02-007-BE-01
   * In plain words: permission reports.usage.read (RouteGuard): any other role gets the standard refusal and a security-log entry.
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); UsagePeriodPolicy.resolve (ST-TNT02-007-BE-04); UsageReportService.forTenant (ST-TNT02-006-BE-04); UsageStateCalculator.stateOf (ST-TNT02-006-BE-05)
   */
  read(): void {
    // TODO: 1 Permission reports.usage.read (RouteGuard): any other role gets the standard refusal and
    //       a security-log entry.
    // TODO: 2 The tenant is read from the session (TenantContext.requireTenant), never from the
    //       request, so a changed tenant id has no effect.
    // TODO: 3 UsagePeriodPolicy.resolve (this month or last month).
    // TODO: 4 UsageReportService.forTenant (slice 6), then the transformer adds percent, left, state
    //       and the reset date.
  }
}
