/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/schemas/passwordSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-013-FE-03
 * @story US-STF01-013
 * @contract none
 * @slice 13  @action new  @kind schema
 * @hf HF-TEN-25-sign-in-tenant-administrator.html  (states: password-expired)
 */

/**
 * Class RTM: ST-STF01-013-FE-03 | US-STF01-013 | none | criteria none of its own (platform controls apply)
 * @class passwordSchema
 * In plain words: Checks a new password and its repeat.
 * @dependencies PasswordPolicy (LLD-EPIC-PLT-01, ST-PLT01-009-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class passwordSchema {

  /**
   * @story US-STF01-013  @contract none  @subtask ST-STF01-013-FE-03
   * In plain words: checks the two fields
   * @dependencies PasswordPolicy (LLD-EPIC-PLT-01, ST-PLT01-009-BE-04)
   */
  parse(): void {
    // TODO: Both fields required; they must be equal; length and rules from PasswordPolicy (platform);
    //       return field errors only, never the value.
  }
}
