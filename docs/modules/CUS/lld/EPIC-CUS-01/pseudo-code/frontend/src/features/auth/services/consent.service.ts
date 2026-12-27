/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/consent.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-009-FE-06
 * @story US-CUS01-009
 * @contract API-AUTH-08, API-AUTH-07
 * @slice 9  @action new  @kind api
 * @hf HF-CUS-03-consent.html  (states: main, hindi-text, full-text-failed-to-load)
 */

/**
 * Class RTM: ST-CUS01-009-FE-06 | US-CUS01-009 | API-AUTH-08, API-AUTH-07 | criteria none of its own (platform controls apply)
 * @class ConsentApi
 * In plain words: Client of API-AUTH-08 and API-AUTH-07.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConsentApi {

  /**
   * @story US-CUS01-009  @contract API-AUTH-08, API-AUTH-07  @subtask ST-CUS01-009-FE-06
   * In plain words: reads the notice
   * @dependencies ApiClient (ST-CUS01-007-FE-12)
   */
  notice(): void {
    // TODO: GET through ApiClient with the language; return summary, choices, never-kept note, full
    //       text and version.
  }

  /**
   * @story US-CUS01-009  @contract API-AUTH-08, API-AUTH-07  @subtask ST-CUS01-009-FE-06
   * In plain words: withdraws choices
   * @dependencies ApiClient (ST-CUS01-007-FE-12)
   */
  withdraw(): void {
    // TODO: PATCH through ApiClient with the two booleans; called by the menu (EPIC-CUS-02).
  }
}
