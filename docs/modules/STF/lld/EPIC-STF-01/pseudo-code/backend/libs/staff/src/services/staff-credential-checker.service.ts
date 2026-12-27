/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-credential-checker.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-06
 * @story US-STF01-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-STF01-001-BE-06 | US-STF01-001 | none | criteria AC-SEC-STF01-25-04, AC-SEC-STF01-41-01
 * @class StaffCredentialChecker
 * In plain words: Does one job of the story: staff sign in with user name and password (phase 1). In short: lower-case the e-mail and read the user from StaffUserRepository or PlatformStaffRepository.
 * @dependencies PasswordHasher.verify (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02); PasswordHasher.verifyDummy (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02); PasswordHasher.needsRehash (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffCredentialChecker {

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-06
   * In plain words: lower-case the e-mail and read the user from StaffUserRepository or PlatformStaffRepository.
   * @dependencies PasswordHasher.verify (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02); PasswordHasher.verifyDummy (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02); PasswordHasher.needsRehash (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02)
   */
  check(): void {
    // TODO: 1 Lower-case the e-mail and read the user from StaffUserRepository or
    //       PlatformStaffRepository.
    // TODO: 2 When there is none, PasswordHasher.verifyDummy so the time is equal.
    // TODO: 3 PasswordHasher.verify; PasswordHasher.needsRehash then rehash on success.
    // TODO: 4 The password never reaches a log (MaskedLogger) or an audit entry.
  }
}
