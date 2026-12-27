/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/origin-refused.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-004-BE-02
 * @story US-INT01-004
 * @contract none
 * @slice 4  @action CorsAllowList  @kind test
 */

/**
 * Class RTM: ST-INT01-004-BE-02 | US-INT01-004 | none | criteria none of its own (platform controls apply)
 * @class OriginRefusedSpec
 * @owasp A05 AC-SEC-INT01-X-14
 * Control (A05): A browser call from an origin not on the allow-list is refused [Reuse CorsAllowList.isAllowed (LLD-EPIC-PLT-01)]
 * In plain words: A test that walks the story or the epic from end to end.
 * @dependencies CorsAllowList.isAllowed (LLD-EPIC-PLT-01, ST-PLT01-003-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OriginRefusedSpec {

  /**
   * @story US-INT01-004  @contract none  @subtask ST-INT01-004-BE-02
   * In plain words: call from a browser origin that is not on the list.
   * @dependencies CorsAllowList.isAllowed (LLD-EPIC-PLT-01, ST-PLT01-003-BE-01)
   */
  assertRefused(): void {
    // TODO: 1 Call from a browser origin that is not on the list.
    // TODO: 2 Assert the call is refused (CorsAllowList.isAllowed).
  }
}
