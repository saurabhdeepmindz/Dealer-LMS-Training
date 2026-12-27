/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-template-part-loader.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-005-BE-06
 * @story US-CNT02-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-005-BE-06 | US-CNT02-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class QuestionTemplatePartLoader
 * In plain words: Loads the questions of the starting content (TemplatePartLoader of CNT-01).
 * @dependencies QuestionImportLoader.writeAll (ST-CNT02-005-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionTemplatePartLoader {

  /**
   * @story US-CNT02-005  @contract none (internal)  @subtask ST-CNT02-005-BE-06
   * In plain words: names the part
   * @dependencies none
   */
  part(): void {
    // TODO: Return the part name questions, used by ContentImportLoader.order to load questions after
    //       stages and lessons.
  }

  /**
   * @story US-CNT02-005  @contract none (internal)  @subtask ST-CNT02-005-BE-06
   * In plain words: implements TemplatePartLoader of CNT-01: reads the question rows of the starting content and calls QuestionImportLoader.writeAll inside the caller's transaction.
   * @dependencies QuestionImportLoader.writeAll (ST-CNT02-005-BE-01)
   */
  load(): void {
    // TODO: Implements TemplatePartLoader of CNT-01: reads the question rows of the starting content
    //       and calls QuestionImportLoader.writeAll inside the caller's transaction.
  }
}
