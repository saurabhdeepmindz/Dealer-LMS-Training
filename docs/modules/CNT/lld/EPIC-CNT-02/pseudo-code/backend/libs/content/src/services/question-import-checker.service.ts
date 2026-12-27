/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-import-checker.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-004-BE-02
 * @story US-CNT02-004
 * @contract none (internal)
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-004-BE-02 | US-CNT02-004 | none (internal) | criteria AC-SEC-CNT02-40-06
 * @class QuestionImportChecker
 * @owasp A08 AC-SEC-CNT02-40-06
 * Control (A08): The stored spreadsheet and pictures are checked against their checksum when read again; a changed file is refused [Reuse ChecksumGuard.verify, FileStore.get (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform gives the import template and checks a question file (phase 1). In short: FileStore.get for the spreadsheet and the zip; ChecksumGuard.verify refuses a changed file (checksum).
 * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); PictureZipReader.assertSafe (ST-CNT02-004-BE-04); ImportRowReader.rows (ST-CNT02-004-BE-03); QuestionOptionRules.assertOptions (ST-CNT02-002-BE-02); ImportReportBuilder.add (ST-CNT02-004-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionImportChecker {

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-02
   * In plain words: FileStore.get for the spreadsheet and the zip; ChecksumGuard.verify refuses a changed file (checksum).
   * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); PictureZipReader.assertSafe (ST-CNT02-004-BE-04); ImportRowReader.rows (ST-CNT02-004-BE-03); QuestionOptionRules.assertOptions (ST-CNT02-002-BE-02); ImportReportBuilder.add (ST-CNT02-004-BE-05)
   */
  check(): void {
    // TODO: 1 FileStore.get for the spreadsheet and the zip; ChecksumGuard.verify refuses a changed
    //       file (checksum).
    // TODO: 2 PictureZipReader.open and assertSafe when a zip exists.
    // TODO: 3 ImportRowReader.rows reads each row with every cell as text.
    // TODO: 4 For each row: QuestionOptionRules.assertOptions, number free
    //       (QuestionNumberService.assertFree) and a picture name found in the zip; each finding goes to
    //       ImportReportBuilder.add as error or warning (point P-7).
    // TODO: 5 Save the report and set Checked (no error) or Failed (any error).
  }
}
