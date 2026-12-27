/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/code-request.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-008-FE-08
 * @story US-CUS01-008
 * @contract API-AUTH-02
 * @slice 8  @action new  @kind api
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

/**
 * Class RTM: ST-CUS01-008-FE-08 | US-CUS01-008 | API-AUTH-02 | criteria none of its own (platform controls apply)
 * @class CodeRequestApi
 * In plain words: Client of API-AUTH-02.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CodeRequestApi {

  /**
   * @story US-CUS01-008  @contract API-AUTH-02  @subtask ST-CUS01-008-FE-08
   * In plain words: requests a code
   * @dependencies ApiClient (ST-CUS01-007-FE-12)
   */
  request(): void {
    // TODO: POST through ApiClient with registrationId; return resendAfterSeconds and maskedMobile.
  }
}
