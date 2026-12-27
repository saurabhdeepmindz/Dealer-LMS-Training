/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/sign-in.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-010-FE-07
 * @story US-CUS01-010
 * @contract API-AUTH-03
 * @slice 10  @action new  @kind api
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

/**
 * Class RTM: ST-CUS01-010-FE-07 | US-CUS01-010 | API-AUTH-03 | criteria none of its own (platform controls apply)
 * @class SignInApi
 * In plain words: Client of API-AUTH-03.
 * @dependencies ApiClient (ST-CUS01-007-FE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SignInApi {

  /**
   * @story US-CUS01-010  @contract API-AUTH-03  @subtask ST-CUS01-010-FE-07
   * In plain words: verifies the code
   * @dependencies ApiClient (ST-CUS01-007-FE-12)
   */
  verify(): void {
    // TODO: POST through ApiClient with registrationId and the six digits; map CODE_WRONG,
    //       CODE_EXPIRED, CODE_LOCKED to their states.
  }
}
