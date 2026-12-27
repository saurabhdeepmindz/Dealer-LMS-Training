/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/controllers/tenants/platform-limits.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-006-BE-01
 * @story US-TNT02-006
 * @contract API-PLT-10
 * @slice 6  @action new  @kind controller
 */

/**
 * Class RTM: ST-TNT02-006-BE-01 | US-TNT02-006 | API-PLT-10 | criteria AC-SEC-TNT02-46-01, AC-SEC-TNT02-46-02
 * @class PlatformLimitsController
 * @owasp A01 AC-SEC-TNT02-46-02
 * Control (A01): A Tenant Administrator calling the all-tenants usage gets the refusal; own figures only from API-RES-06 [Reuse RouteGuard, RbacMatrix (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PLT-10. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PlatformLimitsController {

  /**
   * @story US-TNT02-006  @contract API-PLT-10  @subtask ST-TNT02-006-BE-01
   * In plain words: permission platform.limits.read: a Tenant Administrator gets the refusal (403 and a security-log entry), never their own row; their figures come only from API-RES-06.
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
   */
  list(): void {
    // TODO: Permission platform.limits.read: a Tenant Administrator gets the refusal (403 and a
    //       security-log entry), never their own row; their figures come only from API-RES-06.
  }
}
