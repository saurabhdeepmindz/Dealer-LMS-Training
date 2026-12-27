/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/controllers/tenants/model-catalogue.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-001-BE-01
 * @story US-TNT02-001
 * @contract API-PLT-07, API-PLT-08
 * @slice 1  @action new  @kind controller
 */

/**
 * Class RTM: ST-TNT02-001-BE-01 | US-TNT02-001 | API-PLT-07, API-PLT-08 | criteria AC-SEC-TNT02-45-01, AC-SEC-TNT02-45-05
 * @class ModelCatalogueController
 * @owasp A04 AC-SEC-TNT02-45-05
 * Control (A04): The same save sent twice gives the same result and one audit entry per real change [Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PLT-07, API-PLT-08. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies ModelCatalogueService.readCatalogue (ST-TNT02-001-BE-04); ModelCatalogueService.readDefault (ST-TNT02-001-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ModelCatalogueController {

  /**
   * @story US-TNT02-001  @contract API-PLT-07, API-PLT-08  @subtask ST-TNT02-001-BE-01
   * In plain words: permission platform.models.read (RouteGuard); one call to readCatalogue and readDefault; the transformer shapes names and tiers (text only).
   * @dependencies ModelCatalogueService.readCatalogue (ST-TNT02-001-BE-04); ModelCatalogueService.readDefault (ST-TNT02-001-BE-04)
   */
  read(): void {
    // TODO: Permission platform.models.read (RouteGuard); one call to readCatalogue and readDefault;
    //       the transformer shapes names and tiers (text only).
  }

  /**
   * @story US-TNT02-001  @contract API-PLT-07, API-PLT-08  @subtask ST-TNT02-001-BE-01
   * In plain words: route: GET /api/admin/v1/platform/models (contract API-PLT-07).
   * @dependencies none
   */
  saveDefault(): void {
    // TODO: Route: GET /api/admin/v1/platform/models (contract API-PLT-07).
    // TODO: Refusals the contract names: 403 FORBIDDEN; 401 UNAUTHORIZED; 422 VALIDATION_FAILED; 429
    //       RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
