/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/import-report.builder.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-004-BE-05
 * @story US-CNT02-004
 * @contract none (internal)
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-004-BE-05 | US-CNT02-004 | none (internal) | criteria none of its own (platform controls apply)
 * @class ImportReportBuilder
 * In plain words: Collects the findings of the import check.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportReportBuilder {

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-05
   * In plain words: adds one finding
   * @dependencies none
   */
  add(): void {
    // TODO: Add row number, column, kind (error or warning) and a plain message that never repeats the
    //       cell text (it may hold formulas or markup) (AC-SEC-CNT02-40-03).
  }

  /**
   * @story US-CNT02-004  @contract none (internal)  @subtask ST-CNT02-004-BE-05
   * In plain words: builds the report
   * @dependencies none
   */
  build(): void {
    // TODO: Return the findings in row order with the counts of rows, errors and warnings; stored as
    //       the report of the import.
  }
}
