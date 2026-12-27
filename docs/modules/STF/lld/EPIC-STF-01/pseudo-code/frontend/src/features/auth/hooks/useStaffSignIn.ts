/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/hooks/useStaffSignIn.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-011-FE-04
 * @story US-STF01-011
 * @contract none
 * @slice 11  @action new  @kind hook
 * @hf HF-PLT-41-sign-in-platform-administrator.html  (states: main, wrong-password-or-code, locked-account)
 */

/**
 * Class RTM: ST-STF01-011-FE-04 | US-STF01-011 | none | criteria none of its own (platform controls apply)
 * @class useStaffSignIn
 * In plain words: Loads or sends data for the screen and hands the result to the component.
 * @dependencies StaffAuthApi.signIn (ST-STF01-011-FE-05); StaffAuthApi.secondStep (ST-STF01-011-FE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useStaffSignIn(): unknown {

  /**
   * @story US-STF01-011  @contract none  @subtask ST-STF01-011-FE-04
   * In plain words: StaffAuthApi.signIn (e-mail, password, a new Idempotency-Key).
   * @dependencies StaffAuthApi.signIn (ST-STF01-011-FE-05); StaffAuthApi.secondStep (ST-STF01-011-FE-05)
   */
  function signIn(): void {
    // TODO: 1 StaffAuthApi.signIn (e-mail, password, a new Idempotency-Key).
    // TODO: 2 When the answer says secondStepRequired, call StaffAuthApi.secondStep with the code of
    //       the same form.
    // TODO: 3 On success go to the Tenants list (ROUTES).
    // TODO: 4 On 401, 423 or 403 map the standard error code to SignInAlert text; show 'tries left'
    //       only as the server gives it.
  }
}
