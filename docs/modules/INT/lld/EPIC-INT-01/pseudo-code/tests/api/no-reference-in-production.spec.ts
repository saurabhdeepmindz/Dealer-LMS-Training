/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/no-reference-in-production.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-004-BE-01
 * @story US-INT01-004
 * @contract none
 * @slice 4  @action StartupCheck, SecureBootstrap  @kind test
 */

/**
 * Class RTM: ST-INT01-004-BE-01 | US-INT01-004 | none | criteria none of its own (platform controls apply)
 * @class NoReferenceInProduction
 * @owasp A05 AC-SEC-INT01-X-13
 * Control (A05): Production serves no reference page or debug endpoint; the contract file is the only description [Reuse StartupCheck.run (LLD-EPIC-PLT-01)]
 * In plain words: Test that production serves no reference page and no debug route.
 * @dependencies StartupCheck.run (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04); SecureBootstrap.apply (LLD-EPIC-PLT-01, ST-PLT01-014-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NoReferenceInProduction {

  /**
   * @story US-INT01-004  @contract none  @subtask ST-INT01-004-BE-01
   * In plain words: start the app with the production settings (StartupCheck.run).
   * @dependencies StartupCheck.run (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04); SecureBootstrap.apply (LLD-EPIC-PLT-01, ST-PLT01-014-BE-05)
   */
  assertNoPage(): void {
    // TODO: 1 Start the app with the production settings (StartupCheck.run).
    // TODO: 2 Assert that no route serves the reference page, the OpenAPI file or a debug endpoint;
    //       the contract file is the only description given.
  }

  /**
   * @story US-INT01-004  @contract none  @subtask ST-INT01-004-BE-01
   * In plain words: start the app in production mode; request /docs, /swagger, /api-docs, /debug, /metrics and /health/detail from outside.
   * @dependencies none
   */
  assertNoDebugRoute(): void {
    // TODO: 1 Start the app in production mode; request /docs, /swagger, /api-docs, /debug, /metrics
    //       and /health/detail from outside.
    // TODO: 2 Expect 404 for each (the two health probes of API-HLT-01 and API-HLT-02 excepted).
  }
}
