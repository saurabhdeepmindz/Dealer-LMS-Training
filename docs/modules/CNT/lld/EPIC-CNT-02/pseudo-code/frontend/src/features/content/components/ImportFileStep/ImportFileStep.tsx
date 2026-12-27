/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/ImportFileStep/ImportFileStep.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-008-FE-03
 * @story US-CNT02-008
 * @contract none (internal)
 * @slice 8  @action new  @kind component
 * @hf HF-CNT-40-import-a-question-bank.html  (states: main, file-with-errors-answer-4-empty-option, same-question-twice, pictures-in-a-separate-zip-file)
 */

/**
 * Class RTM: ST-CNT02-008-FE-03 | US-CNT02-008 | none (internal) | criteria none of its own (platform controls apply)
 * @class ImportFileStep
 * In plain words: The step where the spreadsheet and the optional zip are chosen (CNT-40).
 * @dependencies QuestionImportService (ST-CNT02-004-BE-01); ImportApi.startCheck (ST-CNT02-008-FE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function ImportFileStep(): unknown {

  /**
   * @story US-CNT02-008  @contract none (internal)  @subtask ST-CNT02-008-FE-03
   * In plain words: the step where the spreadsheet and the optional zip are chosen (cnt-40)
   * @dependencies QuestionImportService (ST-CNT02-004-BE-01); ImportApi.startCheck (ST-CNT02-008-FE-08)
   */
  function render(): void {
    // TODO: 1 Show Download the template, a spreadsheet picker and an optional picture zip picker;
    //       each uses useFileUpload.
    // TODO: 2 Check starts QuestionImportService through ImportApi.startCheck and moves to the report
    //       step; a refused file shows its reason.
  }
}
