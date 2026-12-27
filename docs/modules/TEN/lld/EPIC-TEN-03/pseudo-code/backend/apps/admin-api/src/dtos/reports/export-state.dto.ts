/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/export-state.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-005-BE-11
 * @story US-TEN03-005
 * @contract API-RES-08
 * @slice 5  @action new  @kind dto  @phase 1
 */

/**
 * Class RTM: ST-TEN03-005-BE-11 | US-TEN03-005 | API-RES-08 | criteria none of its own (platform controls apply)
 * @class ExportStateDto
 * In plain words: Names and checks the fields of API-RES-08. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ExportStateDto {
  // TODO: LLD says: (response shape)
  // TODO: The fields of API-RES-08 (name, type, required, rule):
  // TODO: field exportId (path) : string : required yes : An export started by the signed-in tenant
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
