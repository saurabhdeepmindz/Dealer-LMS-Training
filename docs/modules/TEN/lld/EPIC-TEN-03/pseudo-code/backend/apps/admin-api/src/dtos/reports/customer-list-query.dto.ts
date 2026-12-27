/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/customer-list-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-002-BE-04
 * @story US-TEN03-002
 * @contract API-RES-02
 * @slice 2  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN03-002-BE-04 | US-TEN03-002 | API-RES-02 | criteria AC-SEC-TEN03-36-05
 * @class CustomerListQueryDto
 * In plain words: Names and checks the fields of API-RES-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerListQueryDto {

  /**
   * @story US-TEN03-002  @contract API-RES-02  @subtask ST-TEN03-002-BE-04
   * In plain words: the fields of API-RES-02 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-RES-02 (name, type, required, rule):
    // TODO: field limit (query) : integer 1 to 100 : required no : Default 20, maximum 100 (register
    //       fact 1)
    // TODO: field cursor (query) : string : required no : From the last answer (meta.nextCursor)
    // TODO: field search (query) : string, up to 80 : required no : Name or Customer ID; plain text
    // TODO: field dealer (query) : string : required no : A dealer of the tenant
    // TODO: field stage (query) : awareness | education | assessment | completed : required no : Stage
    //       names of the programme
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
