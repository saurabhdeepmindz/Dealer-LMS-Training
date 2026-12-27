/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/controllers/tenants/tenant-offboard.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-005-BE-01
 * @story US-TNT01-005
 * @contract API-PLT-06
 * @slice 5  @action new  @kind controller
 */

/**
 * Class RTM: ST-TNT01-005-BE-01 | US-TNT01-005 | API-PLT-06 | criteria AC-SEC-TNT01-42-01, AC-SEC-TNT01-44-01, AC-SEC-TNT01-44-03
 * @class TenantOffboardController
 * @owasp A04 AC-SEC-TNT01-44-03
 * Control (A04): A double click or retry on Offboard has no second effect [Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PLT-06. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantOffboardController {

  /**
   * @story US-TNT01-005  @contract API-PLT-06  @subtask ST-TNT01-005-BE-01
   * In plain words: route: POST /api/admin/v1/platform/tenants/{tenantId}/offboard (contract API-PLT-06).
   * @dependencies none
   */
  offboard(): void {
    // TODO: Route: POST /api/admin/v1/platform/tenants/{tenantId}/offboard (contract API-PLT-06).
    // TODO: Refusals the contract names: 422 CODE_MISMATCH; 409 INVALID_STATE; 404 NOT_FOUND; 400
    //       BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
