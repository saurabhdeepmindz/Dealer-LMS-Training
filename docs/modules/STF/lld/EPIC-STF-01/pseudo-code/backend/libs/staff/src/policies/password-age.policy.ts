/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/policies/password-age.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-09
 * @story US-STF01-001
 * @contract none
 * @slice 1  @action new  @kind policy
 */

/**
 * Class RTM: ST-STF01-001-BE-09 | US-STF01-001 | none | criteria AC-SEC-STF01-25-04
 * @class PasswordAgePolicy
 * In plain words: Decides whether a staff password is older than the allowed age.
 * @dependencies StaffAuthConfig (ST-STF01-001-BE-10); StaffSignInService.signIn (ST-STF01-001-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PasswordAgePolicy {

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-09
   * In plain words: tells whether the password has expired
   * @dependencies StaffAuthConfig (ST-STF01-001-BE-10); StaffSignInService.signIn (ST-STF01-001-BE-04)
   */
  isExpired(): void {
    // TODO: 1 Take passwordChangedAt of the user and the maximum age from StaffAuthConfig (suggested
    //       90 days, to confirm); expired when now is later than passwordChangedAt plus the age.
    // TODO: 2 A user who has never changed the password counts from the creation or invitation-accept
    //       date; StaffSignInService.signIn sets passwordExpired and issues no session when this returns
    //       true.
  }
}
