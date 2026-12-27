/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/list-users.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-007-BE-02
 * @story US-STF01-007
 * @contract API-ACC-01
 * @slice 7  @action new  @kind dto
 */

/**
 * Class RTM: ST-STF01-007-BE-02 | US-STF01-007 | API-ACC-01 | criteria AC-SEC-STF01-39-01
 * @class ListUsersQueryDto
 * In plain words: Names and checks the fields of API-ACC-01. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ListUsersQueryDto {
  // TODO: LLD says: (query class with page, sort, filter; result class)
  // TODO: The fields of API-ACC-01 (name, type, required, rule):
  // TODO: field limit (query) : integer 1 to 100 : required no : Default 20
  // TODO: field cursor (query) : string : required no : From the last page
  // TODO: field search (query) : string up to 80 : required no : Name or e-mail, plain text
  // TODO: field role (query) : tenant_administrator | content_owner : required no : On the allowed
  //       list only
  // TODO: field status (query) : invited | active | deactivated : required no : On the allowed list
  //       only
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
