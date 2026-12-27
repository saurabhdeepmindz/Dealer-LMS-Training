/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/start-report-export.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-005-BE-10
 * @story US-TEN03-005
 * @contract API-RES-07
 * @slice 5  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN03-005-BE-10 | US-TEN03-005 | API-RES-07 | criteria none of its own (platform controls apply)
 * @class StartReportExportDto
 * In plain words: Names and checks the fields of API-RES-07. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StartReportExportDto {

  /**
   * @story US-TEN03-005  @contract API-RES-07  @subtask ST-TEN03-005-BE-10
   * In plain words: the fields of API-RES-07 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-RES-07 (name, type, required, rule):
    // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
    //       each action; a repeat returns the first result with no second effect
    // TODO: field report : customers | certificates : required yes : Only these two in the contract;
    //       other reports are TBD-Future (open point P-3)
    // TODO: field search, dealer, stage, status : as the list : required no : The export follows the
    //       filters of the page it is started from
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
