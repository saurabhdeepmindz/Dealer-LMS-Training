/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/published-question-reader.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-003-BE-06
 * @story US-CNT02-003
 * @contract none (internal)
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-003-BE-06 | US-CNT02-003 | none (internal) | criteria none of its own (platform controls apply)
 * @class PublishedQuestionReader
 * In plain words: The read door of the quiz for published questions.
 * @dependencies QuestionRepository.listPage (ST-CNT02-001-BE-04); QuestionVersionRepository.find (ST-CNT02-001-BE-05); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublishedQuestionReader {

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-06
   * In plain words: counts drawable questions
   * @dependencies none
   */
  count(): void {
    // TODO: Count the published questions of the tenant for the allowed vehicle types.
  }

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-06
   * In plain words: lists ids that may be drawn
   * @dependencies QuestionRepository.listPage (ST-CNT02-001-BE-04); QuestionVersionRepository.find (ST-CNT02-001-BE-05); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
   */
  drawable(): void {
    // TODO: Return ids and versions of published questions for the vehicle types, leaving out the ids
    //       already seen; never the right option.
  }

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-06
   * In plain words: reads question text and options
   * @dependencies none
   */
  byVersions(): void {
    // TODO: Return text, options and picture reference of the given versions without the correct
    //       option.
  }

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-06
   * In plain words: reads the right options for scoring
   * @dependencies none
   */
  keysFor(): void {
    // TODO: Return a map question id to correct option for the given versions; only the scoring
    //       service of EPIC-CUS-06 calls this method, and the result is never logged or returned
    //       (AC-SEC-CUS-06-X-04).
  }
}
