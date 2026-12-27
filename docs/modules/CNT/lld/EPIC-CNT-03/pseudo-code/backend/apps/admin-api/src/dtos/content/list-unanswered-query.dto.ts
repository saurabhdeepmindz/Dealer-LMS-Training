/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/list-unanswered-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-004-BE-04
 * @story US-CNT03-004
 * @contract API-CNT-22
 * @slice 4  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT03-004-BE-04 | US-CNT03-004 | API-CNT-22 | criteria AC-SEC-CNT03-32-05
 * @class ListUnansweredQueryDto
 * In plain words: Names and checks the fields of API-CNT-22. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ListUnansweredQueryDto {
  // TODO: LLD says: (tab, limit, cursor, sort, status, period)
  // TODO: The fields of API-CNT-22 (name, type, required, rule):
  // TODO: field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the
  //       question list), maximum 100
  // TODO: field cursor (query) : string : required no : From the previous page
  // TODO: field search (query) : string up to 100 : required no : Plain text; quotes and script are
  //       treated as text
  // TODO: field tab (query) : unanswered | modelAnswers : required yes : Which list
  // TODO: field dealer (query) : string : required no : Default all dealers
  // TODO: field days (query) : 1 | 7 | 30 : required no : Default 30
  // TODO: field sort (query) : timesAsked | lastAsked | date : required no : Only names on the
  //       allow-list
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
