/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/services/staff-auth.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-011-FE-05
 * @story US-STF01-011
 * @contract none
 * @slice 11  @action new  @kind api
 * @hf HF-PLT-41-sign-in-platform-administrator.html  (states: main, wrong-password-or-code, locked-account)
 */

/**
 * Class RTM: ST-STF01-011-FE-05 | US-STF01-011 | none | criteria none of its own (platform controls apply)
 * @class StaffAuthApi
 * In plain words: The calls of the staff sign-in screens.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffAuthApi {

  /**
   * @story US-STF01-011  @contract none  @subtask ST-STF01-011-FE-05
   * In plain words: calls API-STA-01
   * @dependencies none
   */
  signIn(): void {
    // TODO: POST sign-in through the shared api client with a new Idempotency-Key; return the typed
    //       answer (secondStepRequired, passwordExpired).
  }

  /**
   * @story US-STF01-011  @contract none  @subtask ST-STF01-011-FE-05
   * In plain words: calls API-STA-02
   * @dependencies none
   */
  secondStep(): void {
    // TODO: POST the code with the first-step proof cookie; return the typed answer.
  }

  /**
   * @story US-STF01-011  @contract none  @subtask ST-STF01-011-FE-05
   * In plain words: calls API-STA-05
   * @dependencies none
   */
  forgot(): void {
    // TODO: POST the e-mail; the answer is always 202; show the same message whatever the address.
  }

  /**
   * @story US-STF01-011  @contract none  @subtask ST-STF01-011-FE-05
   * In plain words: calls API-STA-06
   * @dependencies none
   */
  reset(): void {
    // TODO: POST the link value and the new password; the value comes from the address and is not
    //       stored.
  }

  /**
   * @story US-STF01-011  @contract none  @subtask ST-STF01-011-FE-05
   * In plain words: calls API-STA-08
   * @dependencies none
   */
  me(): void {
    // TODO: GET who am I (name, role, menu, tenant); used for the menu and for '(you)' in the users
    //       list.
  }

  /**
   * @story US-STF01-011  @contract none  @subtask ST-STF01-011-FE-05
   * In plain words: calls API-STA-03
   * @dependencies none
   */
  refresh(): void {
    // TODO: POST refresh; the shared client retries once after a 401 and then goes to sign-in.
  }

  /**
   * @story US-STF01-011  @contract none  @subtask ST-STF01-011-FE-05
   * In plain words: calls API-STA-04
   * @dependencies none
   */
  signOut(): void {
    // TODO: POST sign-out; clear the client cache after the call.
  }
}
