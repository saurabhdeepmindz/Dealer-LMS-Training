/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/controllers/integrations/webhook.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-010-BE-07
 * @story US-INT01-010
 * @contract TBD-INT01-C06, TBD-INT01-C07, TBD-INT01-C08
 * @slice 10  @action RouteGuard, RequirePermission, IdempotencyInterceptor, NoStoreInterceptor  @kind controller
 */

/**
 * Class RTM: ST-INT01-010-BE-07 | US-INT01-010 | TBD-INT01-C06, TBD-INT01-C07, TBD-INT01-C08 | criteria none of its own (platform controls apply)
 * @class WebhookController
 * In plain words: Thin door for TBD-INT01-C06, TBD-INT01-C07, TBD-INT01-C08. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); WebhookSubscriptionService.register (ST-INT01-010-BE-06); RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); WebhookSubscriptionService.list (ST-INT01-010-BE-06); WebhookTransformer.toListItem (ST-INT01-010-BE-09); WebhookSubscriptionService.remove (ST-INT01-010-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WebhookController {

  /**
   * @story US-INT01-010  @contract TBD-INT01-C06, TBD-INT01-C07, TBD-INT01-C08  @subtask ST-INT01-010-BE-07
   * In plain words: refuse without the permission webhooks.manage (RouteGuard).
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); WebhookSubscriptionService.register (ST-INT01-010-BE-06)
   */
  register(): void {
    // TODO: 1 Refuse without the permission webhooks.manage (RouteGuard).
    // TODO: 2 Idempotency-Key.
    // TODO: 3 Validate the body (RegisterWebhookDto).
    // TODO: 4 Call WebhookSubscriptionService.register.
    // TODO: 5 The answer with the signing secret is marked not cacheable.
  }

  /**
   * @story US-INT01-010  @contract TBD-INT01-C06, TBD-INT01-C07, TBD-INT01-C08  @subtask ST-INT01-010-BE-07
   * In plain words: route needs integrations.webhooks.read (RequirePermission); only the Tenant Administrator passes.
   * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); WebhookSubscriptionService.list (ST-INT01-010-BE-06); WebhookTransformer.toListItem (ST-INT01-010-BE-09)
   */
  list(): void {
    // TODO: 1 Route needs integrations.webhooks.read (RequirePermission); only the Tenant
    //       Administrator passes.
    // TODO: 2 Call WebhookSubscriptionService.list; return through WebhookTransformer.toListItem.
  }

  /**
   * @story US-INT01-010  @contract TBD-INT01-C06, TBD-INT01-C07, TBD-INT01-C08  @subtask ST-INT01-010-BE-07
   * In plain words: route needs integrations.webhooks.manage; take the id from the path (UUID) and the Idempotency-Key.
   * @dependencies WebhookSubscriptionService.remove (ST-INT01-010-BE-06)
   */
  remove(): void {
    // TODO: 1 Route needs integrations.webhooks.manage; take the id from the path (UUID) and the
    //       Idempotency-Key.
    // TODO: 2 Call WebhookSubscriptionService.remove; an id of another tenant answers 404; a repeat
    //       answers success.
  }
}
