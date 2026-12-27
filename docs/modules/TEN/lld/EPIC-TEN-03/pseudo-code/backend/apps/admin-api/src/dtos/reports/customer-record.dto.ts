/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/customer-record.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-002-BE-06
 * @story US-TEN03-002
 * @contract API-RES-03
 * @slice 2  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN03-002-BE-06 | US-TEN03-002 | API-RES-03 | criteria none of its own (platform controls apply)
 * @class CustomerRecordDto
 * In plain words: Names and checks the fields of API-RES-03. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerRecordDto {
  // TODO: LLD says: (response shape)
  // TODO: The fields of API-RES-03 (name, type, required, rule):
  // TODO: field customerId (path) : string : required yes : A customer of the signed-in tenant; any
  //       other id answers as not found
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
