/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/controllers/dealers/dealer-write.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-002-BE-09
 * @story US-TEN02-002
 * @contract API-NET-02, API-NET-03
 * @slice 2  @action new  @kind controller  @phase 1
 */

/**
 * Class RTM: ST-TEN02-002-BE-09 | US-TEN02-002 | API-NET-02, API-NET-03 | criteria AC-SEC-TEN02-35-01, AC-SEC-TEN02-35-02, AC-SEC-TEN02-35-03, AC-SEC-TEN02-35-07
 * @class DealerWriteController
 * @owasp A04 AC-SEC-TEN02-35-07
 * Control (A04): Create, activate or deactivate sent twice has no second effect [Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-NET-02, API-NET-03. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); DealerCommandService.create (ST-TEN02-002-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerWriteController {

  /**
   * @story US-TEN02-002  @contract API-NET-02, API-NET-03  @subtask ST-TEN02-002-BE-09
   * In plain words: role check; tenant from the token (a tenant id in the body is ignored: the DTO has no such field and the pipe refuses unknown fields); replay the first answer for a repeated key ...
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); DealerCommandService.create (ST-TEN02-002-BE-04)
   */
  create(): void {
    // TODO: Role check; tenant from the token (a tenant id in the body is ignored: the DTO has no such
    //       field and the pipe refuses unknown fields); replay the first answer for a repeated key
    //       (IdempotencyInterceptor); one call to the service
  }

  /**
   * @story US-TEN02-002  @contract API-NET-02, API-NET-03  @subtask ST-TEN02-002-BE-09
   * In plain words: route: POST /api/admin/v1/dealers (contract API-NET-02).
   * @dependencies none
   */
  update(): void {
    // TODO: Route: POST /api/admin/v1/dealers (contract API-NET-02).
    // TODO: Refusals the contract names: 409 CONFLICT; 400 BAD_REQUEST; 401 UNAUTHORIZED; 403
    //       FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
