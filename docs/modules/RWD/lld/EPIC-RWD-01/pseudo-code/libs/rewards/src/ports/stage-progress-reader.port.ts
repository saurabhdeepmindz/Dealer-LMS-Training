/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/stage-progress-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-002-BE-03
 * @story US-RWD01-002
 * @contract TBD-RWD01-03 (TBD-Future)
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-RWD01-002-BE-03 | US-RWD01-002 | TBD-RWD01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class StageProgressReaderPort
 * In plain words: A named door to the stage progress of a customer. The learning and assessment libraries give the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface StageProgressReaderPort {

  /**
   * @story US-RWD01-002  @contract TBD-RWD01-03 (TBD-Future)  @subtask ST-RWD01-002-BE-03
   * In plain words: input: tenantId and customerId. Answer: the list of finished stages (awareness, education, assessment) with the finish time of each; an empty list when none.
   * @dependencies none
   */
  // TODO: 1 Input: tenantId and customerId. Answer: the list of finished stages (awareness, education,
  //       assessment) with the finish time of each; an empty list when none.
  // TODO: 2 Refusals: none for an unknown customer (empty list); a failure of the owner is an error
  //       the caller treats as 'not earned yet', never as earned.
  stagesCompleted(): unknown;

  /**
   * @story US-RWD01-002  @contract TBD-RWD01-03 (TBD-Future)  @subtask ST-RWD01-002-BE-03
   * In plain words: input: tenantId and customerId. Answer: true when the customer's latest assessment attempt is passed, else false.
   * @dependencies none
   */
  // TODO: 1 Input: tenantId and customerId. Answer: true when the customer's latest assessment attempt
  //       is passed, else false.
  // TODO: 2 Never return the score or the answers; the grant needs only the yes or no.
  assessmentPassed(): unknown;
}
