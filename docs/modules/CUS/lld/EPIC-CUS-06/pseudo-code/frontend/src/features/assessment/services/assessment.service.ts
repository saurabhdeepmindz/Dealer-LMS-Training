/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/services/assessment.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-013-FE-07
 * @story US-CUS06-013
 * @contract none
 * @slice 13  @action extend  @kind api
 * @hf HF-CUS-14-quiz-result-passed.html  (states: main, opened-without-a-quiz-sample-result-80-percent)
 */

/**
 * Class RTM: ST-CUS06-013-FE-07 | US-CUS06-013 | none | criteria none of its own (platform controls apply)
 * @class assessmentService
 * In plain words: The calls of the quiz screens.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class assessmentService {

  /**
   * @story US-CUS06-013  @contract none  @subtask ST-CUS06-013-FE-07
   * In plain words: reads the result
   * @dependencies none
   */
  getResult(): void {
    // TODO: GET the result route (API-ASM-06) through the shared api client with the attempt id;
    //       return the typed result; never add an answer key.
  }
}
