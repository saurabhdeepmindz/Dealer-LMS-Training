/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/services/tenant-from-credential.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-002-BE-01
 * @story US-INT01-002
 * @contract none
 * @slice 2  @action TenantContext, AccessTokenService, SecurityEventEmitter, AccessDeniedException  @kind service
 */

/**
 * Class RTM: ST-INT01-002-BE-01 | US-INT01-002 | none | criteria none of its own (platform controls apply)
 * @class TenantFromCredential
 * @owasp A01 AC-SEC-INT01-X-01
 * Control (A01): Call without a valid token or key is refused with the standard error and a security entry [Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: the tenant of every call comes from the token or key, never from the request (Phase 1). In short: take the tenant from the verified token or key (never from the request).
 * @dependencies AccessTokenService.verify (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantFromCredential {

  /**
   * @story US-INT01-002  @contract none  @subtask ST-INT01-002-BE-01
   * In plain words: take the tenant from the verified token or key (never from the request).
   * @dependencies AccessTokenService.verify (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
   */
  fix(): void {
    // TODO: 1 Take the tenant from the verified token or key (never from the request).
    // TODO: 2 When no valid credential exists: refuse with the standard error and write the security
    //       entry (SecurityEventEmitter.emit).
    // TODO: 3 Fix the tenant for the rest of the request with TenantContext.run.
    // TODO: 4 Call refuseRequestTenant.
  }

  /**
   * @story US-INT01-002  @contract none  @subtask ST-INT01-002-BE-01
   * In plain words: look for a tenant id in the body, query and address.
   * @dependencies BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
   */
  refuseRequestTenant(): void {
    // TODO: 1 Look for a tenant id in the body, query and address.
    // TODO: 2 Drop it, or refuse the call with the standard error when it differs from the
    //       credential's tenant.
    // TODO: 3 Every read, search and count already carries the tenant filter (BaseModel.forTenant); a
    //       foreign record gives the same answer as a missing one.
  }
}
