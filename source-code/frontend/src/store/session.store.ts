/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/session.store.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-010-FE-09
 * @story US-CUS01-010
 * @contract none
 * @slice 10  @action new  @kind store
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

/**
 * Class RTM: ST-CUS01-010-FE-09 | US-CUS01-010 | none | criteria none of its own (platform controls apply)
 * @class SessionStore
 * In plain words: Client-only marker of the session (no token).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionStore {

  /**
   * @story US-CUS01-010  @contract none  @subtask ST-CUS01-010-FE-09
   * In plain words: sets the marker
   * @dependencies none
   */
  set(): void {
    // TODO: Keep customer name, language, device kind and idle times from the verify answer; the
    //       tokens stay in http-only cookies.
  }

  /**
   * @story US-CUS01-010  @contract none  @subtask ST-CUS01-010-FE-09
   * In plain words: clears the marker
   * @dependencies none
   */
  clear(): void {
    // TODO: Forget everything; called by the session-ended handler (EPIC-CUS-02).
  }
}
