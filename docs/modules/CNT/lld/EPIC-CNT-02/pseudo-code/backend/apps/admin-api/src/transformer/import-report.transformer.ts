/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/transformer/import-report.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-004-BE-12
 * @story US-CNT02-004
 * @contract API-CNT-30, API-CNT-31, API-CNT-33
 * @slice 4  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CNT02-004-BE-12 | US-CNT02-004 | API-CNT-30, API-CNT-31, API-CNT-33 | criteria none of its own (platform controls apply)
 * @class ImportReportTransformer
 * In plain words: Builds the answer of API-CNT-30, API-CNT-31, API-CNT-33 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ImportReportTransformer {

  /**
   * @story US-CNT02-004  @contract API-CNT-30, API-CNT-31, API-CNT-33  @subtask ST-CNT02-004-BE-12
   * In plain words: return only what the contract answers: 202 {data:{importId}}; the check runs in the background and saves nothing to the bank
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toReport(): void {
    // TODO: Return only what the contract answers: 202 {data:{importId}}; the check runs in the
    //       background and saves nothing to the bank
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
