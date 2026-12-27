/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/ports/second-step-enrolment.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-002-BE-04
 * @story US-STF01-002
 * @contract none
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-STF01-002-BE-04 | US-STF01-002 | none | criteria none of its own (platform controls apply)
 * @class SecondStepEnrolmentPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: TBD-STF01-05 (enrolment of the authenticator app): port with a stand-in; no screen or operation yet.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface SecondStepEnrolmentPort {

  /**
   * @story US-STF01-002  @contract none  @subtask ST-STF01-002-BE-04
   * In plain words: contract of enrol: input, answer and refusals as in the register of LLD section 3 (TBD-STF01-05 (enrolment of the authenticator app): port with a stand-in; no screen or operation yet.).
   * @dependencies none
   */
  // TODO: Contract of enrol: input, answer and refusals as in the register of LLD section 3
  //       (TBD-STF01-05 (enrolment of the authenticator app): port with a stand-in; no screen or operation
  //       yet.).
  enrol(): unknown;
}
