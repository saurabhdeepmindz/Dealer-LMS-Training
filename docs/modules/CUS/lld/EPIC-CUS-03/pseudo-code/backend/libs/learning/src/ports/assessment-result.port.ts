/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/assessment-result.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-006-BE-06
 * @story US-CUS03-006
 * @contract none
 * @slice 6  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS03-006-BE-06 | US-CUS03-006 | none | criteria none of its own (platform controls apply)
 * @class AssessmentResultPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over the result operations of EPIC-CUS-06 (TBD-CUS03-06); tests use InMemoryAssessmentResult.
 * @dependencies InMemoryAssessmentResult (ST-CUS03-006-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface AssessmentResultPort {

  /**
   * @story US-CUS03-006  @contract none  @subtask ST-CUS03-006-BE-06
   * In plain words: contract of resultFor: input, answer and refusals as in the register of LLD section 3 (Implemented over the result operations of EPIC-CUS-06 (TBD-CUS03-06); tests use ...
   * @dependencies InMemoryAssessmentResult (ST-CUS03-006-BE-07)
   */
  // TODO: Contract of resultFor: input, answer and refusals as in the register of LLD section 3
  //       (Implemented over the result operations of EPIC-CUS-06 (TBD-CUS03-06); tests use
  //       InMemoryAssessmentResult.).
  resultFor(): unknown;
}
