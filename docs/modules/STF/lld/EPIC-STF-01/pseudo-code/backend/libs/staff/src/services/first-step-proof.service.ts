/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/first-step-proof.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-07
 * @story US-STF01-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-STF01-001-BE-07 | US-STF01-001 | none | criteria AC-SEC-STF01-41-02
 * @class FirstStepProofService
 * In plain words: Holds the single-use proof between the password step and the one-time code step.
 * @dependencies TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); StaffAuthConfig (ST-STF01-001-BE-10); CachePort.setIfAbsent (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FirstStepProofService {

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-07
   * In plain words: creates the short-lived proof after a right password
   * @dependencies TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); StaffAuthConfig (ST-STF01-001-BE-10); CachePort.setIfAbsent (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05)
   */
  issue(): void {
    // TODO: 1 TokenFactory.create; store only TokenFactory.hashForStore in the cache with the proof
    //       seconds from StaffAuthConfig (CachePort.setIfAbsent).
    // TODO: 2 Write the proof as a short-lived cookie (platform request R-2); the value is never
    //       logged.
  }

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-07
   * In plain words: uses the proof once
   * @dependencies none
   */
  consume(): void {
    // TODO: 1 Hash the cookie value and read it from the cache; refuse when absent, already used or
    //       older than the proof seconds.
    // TODO: 2 Delete the entry in the same call so a second use fails (AC-SEC-STF01-41-02).
  }
}
