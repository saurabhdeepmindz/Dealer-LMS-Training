/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/list-answers-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-001-BE-10
 * @story US-CNT03-001
 * @contract API-CNT-18
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT03-001-BE-10 | US-CNT03-001 | API-CNT-18 | criteria AC-SEC-CNT03-31-01
 * @class ListAnswersQueryDto
 * In plain words: Names and checks the fields of API-CNT-18. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ListAnswersQueryDto {
  // TODO: LLD says: (limit, cursor, search, sort, status, topic)
  // TODO: The fields of API-CNT-18 (name, type, required, rule):
  // TODO: field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the
  //       question list), maximum 100
  // TODO: field cursor (query) : string : required no : From the previous page
  // TODO: field search (query) : string up to 100 : required no : Plain text; quotes and script are
  //       treated as text
  // TODO: field status (query) : draft | inReview | approved | retired : required no : API states from
  //       open point P-3; the screen shows approved as Published
  // TODO: field topic (query) : string from the tenant's topic list : required no : Only answers of
  //       this topic
  // TODO: field language (query) : en | hi : required no : Only answers that have text in this
  //       language
  // TODO: field sort (query) : code | question | status | updatedAt : required no : Only names on the
  //       allow-list
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
