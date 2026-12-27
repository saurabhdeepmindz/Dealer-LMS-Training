/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/guards/api-version.guard.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-003-BE-03
 * @story US-INT01-003
 * @contract none
 * @slice 3  @action FailClosedRunner  @kind service
 */

/**
 * Class RTM: ST-INT01-003-BE-03 | US-INT01-003 | none | criteria none of its own (platform controls apply)
 * @class ApiVersionGuard
 * In plain words: Does one job of the story: breaking changes only in a new version, with a support time and a notice (Phase 1). In short: read the version of the path.
 * @dependencies ApiVersionPolicy.assertSupported (ST-INT01-003-BE-02); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiVersionGuard {

  /**
   * @story US-INT01-003  @contract none  @subtask ST-INT01-003-BE-03
   * In plain words: read the version of the path.
   * @dependencies ApiVersionPolicy.assertSupported (ST-INT01-003-BE-02); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
   */
  canActivate(): void {
    // TODO: 1 Read the version of the path.
    // TODO: 2 ApiVersionPolicy.assertSupported(basePath, version).
    // TODO: 3 A retired version is refused with the standard error that names the new version; the
    //       check runs inside FailClosedRunner.run.
  }
}
