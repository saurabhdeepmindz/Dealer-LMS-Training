/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/schemas/inviteUserSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-015-FE-08
 * @story US-STF01-015
 * @contract none
 * @slice 15  @action new  @kind schema
 * @hf HF-TEN-39-users-and-roles.html  (states: invite-user, invitation-expired, only-one-administrator-left)
 */

/**
 * Class RTM: ST-STF01-015-FE-08 | US-STF01-015 | none | criteria none of its own (platform controls apply)
 * @class inviteUserSchema
 * In plain words: Checks the invite form (phase 2).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class inviteUserSchema {

  /**
   * @story US-STF01-015  @contract none  @subtask ST-STF01-015-FE-08
   * In plain words: checks name, e-mail and role
   * @dependencies none
   */
  parse(): void {
    // TODO: Name and e-mail required, e-mail shape, role one of the assignable codes; return field
    //       errors; the server checks again.
  }
}
