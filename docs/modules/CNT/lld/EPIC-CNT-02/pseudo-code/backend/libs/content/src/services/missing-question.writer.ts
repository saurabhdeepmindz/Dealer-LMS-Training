/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/missing-question.writer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-005-BE-03
 * @story US-CNT02-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-005-BE-03 | US-CNT02-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class MissingQuestionWriter
 * In plain words: Keeps free the numbers that a file leaves out.
 * @dependencies MissingQuestionRepository.insert (ST-CNT02-005-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MissingQuestionWriter {

  /**
   * @story US-CNT02-005  @contract none (internal)  @subtask ST-CNT02-005-BE-03
   * In plain words: records the missing numbers
   * @dependencies MissingQuestionRepository.insert (ST-CNT02-005-BE-05)
   */
  write(): void {
    // TODO: For every number between the first and the last of the file that has no row,
    //       MissingQuestionRepository.insert (number, import id) inside the load transaction, so that
    //       numbers stay as sent (AC-SEC-CNT02-40-08).
  }
}
