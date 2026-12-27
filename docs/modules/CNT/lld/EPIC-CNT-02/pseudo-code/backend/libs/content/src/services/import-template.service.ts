/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/import-template.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-004-BE-06
 * @story US-CNT02-004
 * @contract none (internal)
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-004-BE-06 | US-CNT02-004 | none (internal) | criteria none of its own (platform controls apply)
 * @class ImportTemplateService
 * In plain words: Builds the import template (API-CNT-33).
 * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ImportRowReader (ST-CNT02-004-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportTemplateService {

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-06
   * In plain words: builds the template file
   * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04)
   */
  build(): void {
    // TODO: Make the spreadsheet with the column titles, one sample row and the notes; keep it as a
    //       plain stored file; serve with Cache-Control no-store.
  }

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-06
   * In plain words: lists the template columns
   * @dependencies ImportRowReader (ST-CNT02-004-BE-03)
   */
  columns(): void {
    // TODO: Return the column names that ImportRowReader and the template share, so that the template
    //       and the reader never differ.
  }
}
