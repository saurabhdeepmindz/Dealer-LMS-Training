/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/schemas/signInSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-011-FE-06
 * @story US-STF01-011
 * @contract none
 * @slice 11  @action new  @kind schema
 * @hf HF-PLT-41-sign-in-platform-administrator.html  (states: main, wrong-password-or-code, locked-account)
 */

/**
 * Class RTM: ST-STF01-011-FE-06 | US-STF01-011 | none | criteria none of its own (platform controls apply)
 * @class signInSchema
 * In plain words: Checks the sign-in fields before the call.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class signInSchema {

  /**
   * @story US-STF01-011  @contract none  @subtask ST-STF01-011-FE-06
   * In plain words: checks user name, password and code
   * @dependencies none
   */
  parse(): void {
    // TODO: 1 User name: not empty, e-mail shape; password: 1 to 128 characters (the policy is not
    //       shown to a stranger, P-6); code: 6 digits when the field is shown.
    // TODO: 2 Return field errors; the server checks again.
  }
}
