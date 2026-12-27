/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/list-lessons-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-002-BE-09
 * @story US-CNT01-002
 * @contract API-CNT-05, API-CNT-07
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT01-002-BE-09 | US-CNT01-002 | API-CNT-05, API-CNT-07 | criteria AC-SEC-CNT01-27-06, AC-SEC-CNT01-27-08
 * @class ListLessonsQueryDto
 * In plain words: Names and checks the fields of API-CNT-05, API-CNT-07. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ListLessonsQueryDto {
  // TODO: LLD says: (limit, cursor, search, stage, status, sort)
  // TODO: The fields of API-CNT-05 (name, type, required, rule):
  // TODO: field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the
  //       question list), maximum 100
  // TODO: field cursor (query) : string : required no : From the previous page
  // TODO: field search (query) : string up to 100 : required no : Plain text; quotes and script are
  //       treated as text
  // TODO: field stage (query) : string : required no : Only lessons of this stage
  // TODO: field status (query) : draft | inReview | published : required no : Only lessons with this
  //       status
  // TODO: field sort (query) : position | title | updatedAt : required no : Only names on the
  //       allow-list; any other name is refused
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
