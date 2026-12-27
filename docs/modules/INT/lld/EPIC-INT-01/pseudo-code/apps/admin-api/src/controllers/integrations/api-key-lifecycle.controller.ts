/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/controllers/integrations/api-key-lifecycle.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-006-BE-03
 * @story US-INT01-006
 * @contract TBD-INT01-C03, TBD-INT01-C04
 * @slice 6  @action RouteGuard, RequirePermission, IdempotencyInterceptor  @kind controller
 */

/**
 * Class RTM: ST-INT01-006-BE-03 | US-INT01-006 | TBD-INT01-C03, TBD-INT01-C04 | criteria none of its own (platform controls apply)
 * @class ApiKeyLifecycleController
 * In plain words: Thin door for the revoke and change routes of a key.
 * @dependencies ApiKeyLifecycleService.revoke (ST-INT01-006-BE-02); ChangeApiKeyDto (ST-INT01-006-BE-04); ApiKeyLifecycleService.changeRights (ST-INT01-006-BE-02); ApiKeyTransformer.toListItem (ST-INT01-005-BE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyLifecycleController {

  /**
   * @story US-INT01-006  @contract TBD-INT01-C03, TBD-INT01-C04  @subtask ST-INT01-006-BE-03
   * In plain words: route needs integrations.keys.manage; take the key id from the path (UUID) and the Idempotency-Key from the header.
   * @dependencies ApiKeyLifecycleService.revoke (ST-INT01-006-BE-02)
   */
  revoke(): void {
    // TODO: 1 Route needs integrations.keys.manage; take the key id from the path (UUID) and the
    //       Idempotency-Key from the header.
    // TODO: 2 Call ApiKeyLifecycleService.revoke; an id of another tenant answers 404 as for a missing
    //       key; a repeat answers success with no change.
  }

  /**
   * @story US-INT01-006  @contract TBD-INT01-C03, TBD-INT01-C04  @subtask ST-INT01-006-BE-03
   * In plain words: same permission and key id; validate the body with ChangeApiKeyDto.
   * @dependencies ChangeApiKeyDto (ST-INT01-006-BE-04); ApiKeyLifecycleService.changeRights (ST-INT01-006-BE-02); ApiKeyTransformer.toListItem (ST-INT01-005-BE-11)
   */
  change(): void {
    // TODO: 1 Same permission and key id; validate the body with ChangeApiKeyDto.
    // TODO: 2 Call ApiKeyLifecycleService.changeRights; a revoked key answers 409; return the key
    //       through ApiKeyTransformer.toListItem.
  }
}
