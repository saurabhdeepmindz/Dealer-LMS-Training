/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/ports/second-step-enrolment.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-002-BE-05
 * @story US-STF01-002
 * @contract none
 * @slice 2  @action new  @kind fake
 */

/**
 * Class RTM: ST-STF01-002-BE-05 | US-STF01-002 | none | criteria none of its own (platform controls apply)
 * @class InMemorySecondStepEnrolment
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class. Others use it: Stand-in for tests: seeds a known secret.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemorySecondStepEnrolment {

  /**
   * @story US-STF01-002  @contract none  @subtask ST-STF01-002-BE-05
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  enrol(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-STF01-002  @contract none  @subtask ST-STF01-002-BE-05
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
