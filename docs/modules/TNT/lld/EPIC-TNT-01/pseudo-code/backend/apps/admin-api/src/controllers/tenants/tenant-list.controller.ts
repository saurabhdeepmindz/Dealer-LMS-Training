/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/controllers/tenants/tenant-list.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-001-BE-01
 * @story US-TNT01-001
 * @contract API-PLT-01
 * @slice 1  @action new  @kind controller
 */

/**
 * Class RTM: ST-TNT01-001-BE-01 | US-TNT01-001 | API-PLT-01 | criteria AC-SEC-TNT01-42-01
 * @class TenantListController
 * @owasp A01 AC-SEC-TNT01-42-01
 * Control (A01): Only a Platform Administrator may list, suspend or offboard tenants; others are refused and logged [Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PLT-01. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantListController {

  /**
   * @story US-TNT01-001  @contract API-PLT-01  @subtask ST-TNT01-001-BE-01
   * In plain words: permission platform.tenants.read: only a Platform Administrator passes RouteGuard; a Tenant Administrator, Content Owner or customer token is refused and logged. One call to the service.
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01)
   */
  list(): void {
    // TODO: Permission platform.tenants.read: only a Platform Administrator passes RouteGuard; a
    //       Tenant Administrator, Content Owner or customer token is refused and logged. One call to the
    //       service.
  }
}
