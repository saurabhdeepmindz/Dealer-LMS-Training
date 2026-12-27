/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/shown-once.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-007-BE-03
 * @story US-INT01-007
 * @contract none
 * @slice 7  @action NoStoreInterceptor, ResponseMapper  @kind test
 */

/**
 * Class RTM: ST-INT01-007-BE-03 | US-INT01-007 | none | criteria none of its own (platform controls apply)
 * @class ShownOnceSpec
 * @owasp A02 AC-SEC-INT01-X-07
 * Control (A02): Answer that carries a new key or secret tells browsers and proxies not to store it [Reuse NoStoreInterceptor.intercept (LLD-EPIC-PLT-01)]
 * In plain words: Test that a key or secret is shown once and with the no-store headers.
 * @dependencies NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShownOnceSpec {

  /**
   * @story US-INT01-007  @contract none  @subtask ST-INT01-007-BE-03
   * In plain words: create a key and a webhook.
   * @dependencies NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05)
   */
  assertNoStoreHeader(): void {
    // TODO: 1 Create a key and a webhook.
    // TODO: 2 Assert the creation answer carries the no-store headers and that a later read or list
    //       never returns the value (only the end part).
  }

  /**
   * @story US-INT01-007  @contract none  @subtask ST-INT01-007-BE-03
   * In plain words: create a key and a web address; read the list, the single key, the usage and the log answers.
   * @dependencies none
   */
  assertNeverReturnedAgain(): void {
    // TODO: 1 Create a key and a web address; read the list, the single key, the usage and the log
    //       answers.
    // TODO: 2 Expect the key and the secret in none of them; only the creation answer carries it.
  }
}
