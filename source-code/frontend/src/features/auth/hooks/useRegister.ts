/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useRegister.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-008-FE-05
 * @story US-CUS01-008
 * @contract API-AUTH-01
 * @slice 8  @action new  @kind hook
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

/**
 * Class RTM: ST-CUS01-008-FE-05 | US-CUS01-008 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class useRegister
 * In plain words: Sends the registration.
 * @dependencies RegistrationApi.register (ST-CUS01-008-FE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useRegister(): unknown {

  /**
   * @story US-CUS01-008  @contract API-AUTH-01  @subtask ST-CUS01-008-FE-05
   * In plain words: sends the registration
   * @dependencies RegistrationApi.register (ST-CUS01-008-FE-07)
   */
  function submit(): void {
    // TODO: 1 Call RegistrationApi.register with the draft and one Idempotency-Key per action; keep
    //       the key until the answer arrives.
    // TODO: 2 Return registrationId and alreadyRegistered, or the error.
  }
}
