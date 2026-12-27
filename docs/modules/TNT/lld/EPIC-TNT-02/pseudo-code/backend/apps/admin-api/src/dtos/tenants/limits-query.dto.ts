/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/tenants/limits-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-006-BE-02
 * @story US-TNT02-006
 * @contract API-PLT-10
 * @slice 6  @action new  @kind dto
 */

/**
 * Class RTM: ST-TNT02-006-BE-02 | US-TNT02-006 | API-PLT-10 | criteria AC-SEC-TNT02-46-06
 * @class LimitsQueryDto
 * In plain words: Names and checks the fields of API-PLT-10. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LimitsQueryDto {
  // TODO: LLD says: (query class: page, sort, filter, month; result class)
  // TODO: The fields of API-PLT-10 (name, type, required, rule):
  // TODO: field period (query) : YYYY-MM : required no : Default: this month; the HF page offers this
  //       month and last month
  // TODO: field limit (query) : integer 1 to 100 : required no : Default 20
  // TODO: field cursor (query) : string : required no :
  // TODO: field search (query) : string up to 80 : required no : Tenant name or code, plain text
  // TODO: field sort (query) : name | code | percentUsed : required no : On the allowed list only
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
