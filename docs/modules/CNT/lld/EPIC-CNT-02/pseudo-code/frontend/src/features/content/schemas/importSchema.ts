/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/schemas/importSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-008-FE-09
 * @story US-CNT02-008
 * @contract none (internal)
 * @slice 8  @action new  @kind schema
 * @hf HF-CNT-40-import-a-question-bank.html  (states: main, file-with-errors-answer-4-empty-option, same-question-twice, pictures-in-a-separate-zip-file)
 */

/**
 * Class RTM: ST-CNT02-008-FE-09 | US-CNT02-008 | none (internal) | criteria none of its own (platform controls apply)
 * @class ImportSchema
 * In plain words: Checks the import form before the call.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportSchema {

  /**
   * @story US-CNT02-008  @contract none (internal)  @subtask ST-CNT02-008-FE-09
   * In plain words: checks the chosen files and the repeat choice
   * @dependencies none
   */
  parse(): void {
    // TODO: A spreadsheet is chosen; the zip is optional; the repeat choice is one of the three
    //       values; return the field messages; the server checks again.
  }
}
