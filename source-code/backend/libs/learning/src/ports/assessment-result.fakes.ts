/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/assessment-result.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-006-BE-07
 * @story US-CUS03-006
 * @contract none
 * @slice 6  @action new  @kind fake
 */

/**
 * Class RTM: ST-CUS03-006-BE-07 | US-CUS03-006 | none | criteria none of its own (platform controls apply)
 * @class InMemoryAssessmentResult
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryAssessmentResult {

  /**
   * @story US-CUS03-006  @contract none  @subtask ST-CUS03-006-BE-07
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  resultFor(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS03-006  @contract none  @subtask ST-CUS03-006-BE-07
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
