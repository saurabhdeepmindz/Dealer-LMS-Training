/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/controllers/integrations/api-key-usage.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-009-BE-01
 * @story US-INT01-009
 * @contract TBD-INT01-C05
 * @slice 9  @action RouteGuard, RequirePermission  @kind controller
 */

/**
 * Class RTM: ST-INT01-009-BE-01 | US-INT01-009 | TBD-INT01-C05 | criteria none of its own (platform controls apply)
 * @class ApiKeyUsageController
 * In plain words: Thin door for TBD-INT01-C05. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); ApiKeyUsageReport.forPeriod (ST-INT01-009-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyUsageController {

  /**
   * @story US-INT01-009  @contract TBD-INT01-C05  @subtask ST-INT01-009-BE-01
   * In plain words: refuse without the permission; the key must belong to the tenant (another tenant's key id gives the same answer as a missing one).
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); ApiKeyUsageReport.forPeriod (ST-INT01-009-BE-03)
   */
  read(): void {
    // TODO: 1 Refuse without the permission; the key must belong to the tenant (another tenant's key
    //       id gives the same answer as a missing one).
    // TODO: 2 Validate the period (ApiKeyUsageQueryDto).
    // TODO: 3 Call ApiKeyUsageReport.forPeriod.
  }
}
