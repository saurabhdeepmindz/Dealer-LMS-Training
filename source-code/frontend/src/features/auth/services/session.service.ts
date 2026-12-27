/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/services/session.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-007-FE-06
 * @story US-CUS02-007
 * @contract API-AUTH-06, API-AUTH-05
 * @slice 7  @action new  @kind api
 * @hf HF-CUS-20-menu.html  (states: main, hindi-labels, certificate-earned)
 */

/**
 * Class RTM: ST-CUS02-007-FE-06 | US-CUS02-007 | API-AUTH-06, API-AUTH-05 | criteria none of its own (platform controls apply)
 * @class SessionApi
 * In plain words: Client of one contract; it calls the shared client and maps the answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionApi {

  /**
   * @story US-CUS02-007  @contract API-AUTH-06, API-AUTH-05  @subtask ST-CUS02-007-FE-06
   * In plain words: reads the session summary
   * @dependencies none
   */
  read(): void {
    // TODO: GET API-AUTH-06 through the shared request layer; return name, language, idleSeconds,
    //       noticeSeconds.
  }

  /**
   * @story US-CUS02-007  @contract API-AUTH-06, API-AUTH-05  @subtask ST-CUS02-007-FE-06
   * In plain words: ends the session
   * @dependencies none
   */
  end(): void {
    // TODO: POST API-AUTH-05 with an Idempotency-Key; expect 204; the cookies are cleared by the
    //       server.
  }
}
