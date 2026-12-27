/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/api-client.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-007-FE-12
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind lib
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-12 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class ApiClient
 * In plain words: A small shared helper of the front end. Others use it: The only HTTP client; adds the Idempotency-Key, renews the token (API-AUTH-04) and hands a 401 to the session-ended handler (EPIC-CUS-02).
 * @dependencies IdempotencyKey.create (ST-CUS01-007-FE-13)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiClient {

  /**
   * @story US-CUS01-007  @contract none  @subtask ST-CUS01-007-FE-12
   * In plain words: sends a GET
   * @dependencies none
   */
  get(): void {
    // TODO: Send cookies, map the standard error body to an ApiError, hand a 401 to the session-ended
    //       handler (EPIC-CUS-02).
  }

  /**
   * @story US-CUS01-007  @contract none  @subtask ST-CUS01-007-FE-12
   * In plain words: add the Idempotency-Key (IdempotencyKey.create, kept per action), send cookies, map the standard error body to an ApiError; on 401 call the session-ended handler (EPIC-CUS-02).
   * @dependencies IdempotencyKey.create (ST-CUS01-007-FE-13)
   */
  post(): void {
    // TODO: Add the Idempotency-Key (IdempotencyKey.create, kept per action), send cookies, map the
    //       standard error body to an ApiError; on 401 call the session-ended handler (EPIC-CUS-02).
  }

  /**
   * @story US-CUS01-007  @contract none  @subtask ST-CUS01-007-FE-12
   * In plain words: sends a PUT
   * @dependencies none
   */
  put(): void {
    // TODO: As post: Idempotency-Key, cookies, error mapping.
  }

  /**
   * @story US-CUS01-007  @contract none  @subtask ST-CUS01-007-FE-12
   * In plain words: sends a PATCH
   * @dependencies none
   */
  patch(): void {
    // TODO: As post: Idempotency-Key, cookies, error mapping.
  }
}
