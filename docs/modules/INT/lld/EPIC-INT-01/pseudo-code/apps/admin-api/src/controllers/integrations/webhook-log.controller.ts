/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/controllers/integrations/webhook-log.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-012-BE-01
 * @story US-INT01-012
 * @contract TBD-INT01-C09
 * @slice 12  @action RouteGuard, RequirePermission  @kind controller
 */

/**
 * Class RTM: ST-INT01-012-BE-01 | US-INT01-012 | TBD-INT01-C09 | criteria none of its own (platform controls apply)
 * @class WebhookLogController
 * In plain words: Thin door for TBD-INT01-C09. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies WebhookLogQueryDto (ST-INT01-012-BE-02); WebhookLog.list (ST-INT01-012-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookLogController {

  /**
   * @story US-INT01-012  @contract TBD-INT01-C09  @subtask ST-INT01-012-BE-01
   * In plain words: route needs integrations.webhooks.read; only the Tenant Administrator passes.
   * @dependencies WebhookLogQueryDto (ST-INT01-012-BE-02); WebhookLog.list (ST-INT01-012-BE-04)
   */
  list(): void {
    // TODO: 1 Route needs integrations.webhooks.read; only the Tenant Administrator passes.
    // TODO: 2 Validate the query with WebhookLogQueryDto; call WebhookLog.list for the tenant of the
    //       session.
    // TODO: 3 Return one page, or an empty list with a note 'no message sent yet'.
  }
}
