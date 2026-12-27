/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/certificate-list-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-003-BE-05
 * @story US-TEN03-003
 * @contract API-RES-04
 * @slice 3  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN03-003-BE-05 | US-TEN03-003 | API-RES-04 | criteria none of its own (platform controls apply)
 * @class CertificateListQueryDto
 * In plain words: Names and checks the fields of API-RES-04. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateListQueryDto {

  /**
   * @story US-TEN03-003  @contract API-RES-04  @subtask ST-TEN03-003-BE-05
   * In plain words: the fields of API-RES-04 (name, type, required, rule):
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  schema(): void {
    // TODO: The fields of API-RES-04 (name, type, required, rule):
    // TODO: field limit (query) : integer 1 to 100 : required no : Default 20, maximum 100 (register
    //       fact 1)
    // TODO: field cursor (query) : string : required no : From the last answer (meta.nextCursor)
    // TODO: field search (query) : string, up to 80 : required no : Serial number or name
    // TODO: field status (query) : valid | revoked : required no : -
    // TODO: field dealer (query) : string : required no : A dealer of the tenant
    // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for
    //       names and tokens.
  }
}
