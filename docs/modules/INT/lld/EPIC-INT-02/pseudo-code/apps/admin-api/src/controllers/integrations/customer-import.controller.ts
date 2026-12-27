/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/controllers/integrations/customer-import.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-01
 * @story US-INT02-008
 * @contract TBD-INT02-C07
 * @slice 8  @action RouteGuard, RequirePermission, IdempotencyInterceptor, RequestLimitsPolicy, RateLimitGuard  @kind controller
 */

/**
 * Class RTM: ST-INT02-008-BE-01 | US-INT02-008 | TBD-INT02-C07 | criteria none of its own (platform controls apply)
 * @class CustomerImportController
 * @owasp A04 AC-SEC-INT02-X-16
 * @owasp A04 AC-SEC-INT02-X-17
 * Control (A04): A file, Test or save sent twice with the same key has no second effect [Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)]
 * Control (A04): Size, row, page and rate limits refuse with the standard error [Reuse RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for TBD-INT02-C07. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); CustomerFileCheck.check (ST-INT02-008-BE-05); CustomerImportService.start (ST-INT02-008-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerImportController {

  /**
   * @story US-INT02-008  @contract TBD-INT02-C07  @subtask ST-INT02-008-BE-01
   * In plain words: refuse without the permission (RouteGuard).
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); CustomerFileCheck.check (ST-INT02-008-BE-05); CustomerImportService.start (ST-INT02-008-BE-08)
   */
  start(): void {
    // TODO: 1 Refuse without the permission (RouteGuard).
    // TODO: 2 The tenant comes from the token; an import id or layout id of another tenant returns the
    //       same answer as a missing one (BaseModel.forTenant).
    // TODO: 3 Idempotency-Key: the same file sent twice starts one import.
    // TODO: 4 RequestLimitsPolicy.assertWithin (5 MB, 50,000 rows) and the rate limit of the route.
    // TODO: 5 CustomerFileCheck.check, firstRowMatches.
    // TODO: 6 CustomerImportService.start.
    // TODO: 7 Return the import id and state running at once.
  }
}
