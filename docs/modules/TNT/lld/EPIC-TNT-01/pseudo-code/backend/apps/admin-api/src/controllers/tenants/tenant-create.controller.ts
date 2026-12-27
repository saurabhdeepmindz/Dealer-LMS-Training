/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/controllers/tenants/tenant-create.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-01
 * @story US-TNT01-002
 * @contract API-PLT-02
 * @slice 2  @action new  @kind controller
 */

/**
 * Class RTM: ST-TNT01-002-BE-01 | US-TNT01-002 | API-PLT-02 | criteria AC-SEC-TNT01-43-01, AC-SEC-TNT01-43-04
 * @class TenantCreateController
 * @owasp A01 AC-SEC-TNT01-43-01
 * @owasp A04 AC-SEC-TNT01-43-04
 * Control (A01): Only a Platform Administrator may create a tenant; others are refused and logged [Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01)]
 * Control (A04): Create sent twice makes one tenant and one invitation [Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PLT-02. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantCreateController {

  /**
   * @story US-TNT01-002  @contract API-PLT-02  @subtask ST-TNT01-002-BE-01
   * In plain words: route: POST /api/admin/v1/platform/tenants (contract API-PLT-02).
   * @dependencies none
   */
  create(): void {
    // TODO: Route: POST /api/admin/v1/platform/tenants (contract API-PLT-02).
    // TODO: Refusals the contract names: 409 SHORT_CODE_TAKEN; 409 CONFLICT; 400 BAD_REQUEST; 401
    //       UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
