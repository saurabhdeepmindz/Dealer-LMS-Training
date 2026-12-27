/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/dtos/content/list-videos-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-001-BE-07
 * @story US-CNT04-001
 * @contract API-CNT-25
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT04-001-BE-07 | US-CNT04-001 | API-CNT-25 | criteria AC-SEC-CNT04-48-06, AC-SEC-CNT04-48-10
 * @class ListVideosQueryDto
 * In plain words: Names and checks the fields of API-CNT-25. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ListVideosQueryDto {
  // TODO: LLD says: (limit, cursor, search, sort, category, language, status)
  // TODO: The fields of API-CNT-25 (name, type, required, rule):
  // TODO: field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the
  //       question list), maximum 100
  // TODO: field cursor (query) : string : required no : From the previous page
  // TODO: field search (query) : string up to 100 : required no : Plain text; quotes and script are
  //       treated as text
  // TODO: field category (query) : faq | awareness | education | assessment : required no : Frequently
  //       asked questions, awareness, education, assessment
  // TODO: field topic (query) : string from the tenant's list : required no : The topic of the linked
  //       answer
  // TODO: field language (query) : en | hi : required no : One language
  // TODO: field status (query) : draft | inReview | published | retired : required no : One state
  // TODO: field linked (query) : none : required no : Only videos with no linked answer
  // TODO: field sort (query) : title | category | language | length | status | updatedAt : required no
  //       : Only names on the allow-list
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
