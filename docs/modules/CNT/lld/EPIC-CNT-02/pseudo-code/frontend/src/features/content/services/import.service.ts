/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/services/import.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-008-FE-08
 * @story US-CNT02-008
 * @contract none (internal)
 * @slice 8  @action new  @kind api
 * @hf HF-CNT-40-import-a-question-bank.html  (states: main, file-with-errors-answer-4-empty-option, same-question-twice, pictures-in-a-separate-zip-file)
 */

/**
 * Class RTM: ST-CNT02-008-FE-08 | US-CNT02-008 | none (internal) | criteria none of its own (platform controls apply)
 * @class ImportApi
 * In plain words: The calls of the import screen.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportApi {

  /**
   * @story US-CNT02-008  @contract none (internal)  @subtask ST-CNT02-008-FE-08
   * In plain words: downloads the template
   * @dependencies none
   */
  template(): void {
    // TODO: GET API-CNT-33 through the shared api client and give the file to the browser.
  }

  /**
   * @story US-CNT02-008  @contract none (internal)  @subtask ST-CNT02-008-FE-08
   * In plain words: starts the check
   * @dependencies none
   */
  startCheck(): void {
    // TODO: POST API-CNT-30 with the spreadsheet and zip file ids; return the import id.
  }

  /**
   * @story US-CNT02-008  @contract none (internal)  @subtask ST-CNT02-008-FE-08
   * In plain words: reads the report
   * @dependencies none
   */
  report(): void {
    // TODO: GET API-CNT-31 for the import id until the state is checked or failed.
  }

  /**
   * @story US-CNT02-008  @contract none (internal)  @subtask ST-CNT02-008-FE-08
   * In plain words: loads the file
   * @dependencies none
   */
  load(): void {
    // TODO: POST API-CNT-32 with the import id, the repeat choice and a new Idempotency-Key.
  }
}
