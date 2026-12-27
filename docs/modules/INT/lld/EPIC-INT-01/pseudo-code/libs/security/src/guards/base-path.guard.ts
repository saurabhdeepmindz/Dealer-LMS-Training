/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/guards/base-path.guard.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-001-BE-01
 * @story US-INT01-001
 * @contract none
 * @slice 1  @action FailClosedRunner, AccessTokenService  @kind service
 */

/**
 * Class RTM: ST-INT01-001-BE-01 | US-INT01-001 | none | criteria none of its own (platform controls apply)
 * @class BasePathGuard
 * In plain words: Does one job of the story: every screen function is a contract operation with one envelope and error body, and the public path stays closed (Phase 1). In short: read the base path of the request (customer, admin, public) and the audience of the verified token (AccessTokenService.verify).
 * @dependencies AccessTokenService.verify (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class BasePathGuard {

  /**
   * @story US-INT01-001  @contract none  @subtask ST-INT01-001-BE-01
   * In plain words: read the base path of the request (customer, admin, public) and the audience of the verified token (AccessTokenService.verify).
   * @dependencies AccessTokenService.verify (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
   */
  canActivate(): void {
    // TODO: 1 Read the base path of the request (customer, admin, public) and the audience of the
    //       verified token (AccessTokenService.verify).
    // TODO: 2 Refuse with the standard error when they do not match (a customer token on the admin
    //       path).
    // TODO: 3 The check runs inside FailClosedRunner.run: if it cannot decide, refuse.
  }
}
