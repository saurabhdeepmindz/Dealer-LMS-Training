/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/error-body-contract.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-001-BE-02
 * @story US-INT01-001
 * @contract none
 * @slice 1  @action StandardErrorFilter, BaseException  @kind test
 */

/**
 * Class RTM: ST-INT01-001-BE-02 | US-INT01-001 | none | criteria none of its own (platform controls apply)
 * @class ErrorBodyContract
 * @owasp A05 AC-SEC-INT01-X-15
 * Control (A05): Any failure gives the standard body without stack, query or library names [Reuse StandardErrorFilter.catch (LLD-EPIC-PLT-01)]
 * In plain words: Test that every error answer has the one standard body.
 * @dependencies StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ErrorBodyContract {

  /**
   * @story US-INT01-001  @contract none  @subtask ST-INT01-001-BE-02
   * In plain words: call one route of each base path with a wrong body, a wrong token and an unknown id.
   * @dependencies none
   */
  assertShape(): void {
    // TODO: 1 Call one route of each base path with a wrong body, a wrong token and an unknown id.
    // TODO: 2 Expect every answer to have exactly code, message, requestId and the failed fields (when
    //       the error is a validation error), and the success answers data and meta.
  }

  /**
   * @story US-INT01-001  @contract none  @subtask ST-INT01-001-BE-02
   * In plain words: for each app provoke a failure of every kind (validation, refusal, unknown error).
   * @dependencies StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06)
   */
  assertNoInternalDetail(): void {
    // TODO: 1 For each app provoke a failure of every kind (validation, refusal, unknown error).
    // TODO: 2 Assert the body is the standard error (code, message, requestId, fields) and holds no
    //       stack, query text or library name (StandardErrorFilter.catch).
  }
}
