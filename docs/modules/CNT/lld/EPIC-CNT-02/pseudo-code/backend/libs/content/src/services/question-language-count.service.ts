/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-language-count.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-003-BE-07
 * @story US-CNT02-003
 * @contract none (internal)
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-003-BE-07 | US-CNT02-003 | none (internal) | criteria none of its own (platform controls apply)
 * @class QuestionLanguageCountSource
 * In plain words: Counts published questions without Hindi (LanguageCountSource of CNT-01).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionLanguageCountSource {

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-07
   * In plain words: counts questions missing Hindi
   * @dependencies none
   */
  countMissing(): void {
    // TODO: Count published questions of the tenant whose published version has no Hindi text;
    //       registered with PublishedContentCounter.
  }
}
