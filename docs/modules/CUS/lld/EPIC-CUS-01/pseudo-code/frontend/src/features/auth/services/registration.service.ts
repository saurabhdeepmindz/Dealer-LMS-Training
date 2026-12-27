/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/registration.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-008-FE-07
 * @story US-CUS01-008
 * @contract API-AUTH-01
 * @slice 8  @action new  @kind api
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

/**
 * Class RTM: ST-CUS01-008-FE-07 | US-CUS01-008 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class RegistrationApi
 * In plain words: Client of API-AUTH-01.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RegistrationApi {

  /**
   * @story US-CUS01-008  @contract API-AUTH-01  @subtask ST-CUS01-008-FE-07
   * In plain words: registers
   * @dependencies ApiClient (ST-CUS01-007-FE-12)
   */
  register(): void {
    // TODO: POST through ApiClient with name, mobile, language, choices and the dealer token; return
    //       registrationId and alreadyRegistered.
  }
}
