/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/guards/api-key.guard.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-008-BE-01
 * @story US-INT01-008
 * @contract none
 * @slice 8  @action FailClosedRunner, SecurityHeadersInterceptor  @kind service
 */

/**
 * Class RTM: ST-INT01-008-BE-01 | US-INT01-008 | none | criteria none of its own (platform controls apply)
 * @class ApiKeyGuard
 * In plain words: Does one job of the story: A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase). In short: read the key from the header.
 * @dependencies ApiKeyAuthService.authenticate (ST-INT01-008-BE-02); TenantFromCredential.fix (ST-INT01-002-BE-01); KeyRateLimiter.hit (ST-INT01-008-BE-03); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyGuard {

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-01
   * In plain words: read the key from the header.
   * @dependencies ApiKeyAuthService.authenticate (ST-INT01-008-BE-02); TenantFromCredential.fix (ST-INT01-002-BE-01); KeyRateLimiter.hit (ST-INT01-008-BE-03); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
   */
  canActivate(): void {
    // TODO: 1 Read the key from the header.
    // TODO: 2 ApiKeyAuthService.authenticate.
    // TODO: 3 TenantFromCredential.fix sets the tenant from the key.
    // TODO: 4 checkAction for the operation.
    // TODO: 5 KeyRateLimiter.hit.
    // TODO: 6 Any error inside these steps is a refusal (FailClosedRunner.run).
  }
}
