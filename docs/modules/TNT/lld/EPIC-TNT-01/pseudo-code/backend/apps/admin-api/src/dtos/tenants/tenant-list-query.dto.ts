/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/dtos/tenants/tenant-list-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-001-BE-02
 * @story US-TNT01-001
 * @contract API-PLT-01
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-TNT01-001-BE-02 | US-TNT01-001 | API-PLT-01 | criteria AC-SEC-TNT01-42-03, AC-SEC-TNT01-42-04
 * @class TenantListQueryDto
 * In plain words: Names and checks the fields of API-PLT-01. Anything that is not listed is refused before any work starts.
 * @dependencies Tenant (ST-TNT01-001-BE-08); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantListQueryDto {
  // TODO: LLD says: (query class: page, sort, filter, search; result class)
  // TODO: The fields of API-PLT-01 (name, type, required, rule):
  // TODO: field search (query) : string up to 80 : required no : Tenant name, code or programme; plain
  //       text
  // TODO: field state (query) : active | suspended | offboarded : required no : On the allowed list
  //       only
  // TODO: field sort (query) : name | code | state | dealers | customers : required no : On the
  //       allowed list only
  // TODO: field limit (query) : integer 1 to 100 : required no : Default 20 (suggested)
  // TODO: field cursor (query) : string : required no : From the last page
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
