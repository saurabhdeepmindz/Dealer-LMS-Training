/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/list-questions-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-001-BE-11
 * @story US-CNT02-001
 * @contract API-CNT-12
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT02-001-BE-11 | US-CNT02-001 | API-CNT-12 | criteria AC-SEC-CNT02-29-03, AC-SEC-CNT02-29-07
 * @class ListQuestionsQueryDto
 * In plain words: Names and checks the fields of API-CNT-12. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ListQuestionsQueryDto {
  // TODO: LLD says: (limit, cursor, search, status, topic, picture, vehicleType, language, sort)
  // TODO: The fields of API-CNT-12 (name, type, required, rule):
  // TODO: field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the
  //       question list), maximum 100
  // TODO: field cursor (query) : string : required no : From the previous page
  // TODO: field search (query) : string up to 100 : required no : Plain text; quotes and script are
  //       treated as text
  // TODO: field status (query) : draft | inReview | published | archived : required no : Several can
  //       be sent; archived is the Retired state of the FRD (open point P-2)
  // TODO: field topic (query) : string from the tenant's topic list : required no : Only questions of
  //       this topic
  // TODO: field language (query) : en | hi : required no : Only questions that have text in this
  //       language
  // TODO: field vehicleType (query) : genericAny | twoWheeler | carLight | goodsHeavy | busTaxiAuto |
  //       tractorTowing, several allowed : required no : Questions of any chosen type (FR-045.9, open point
  //       P-8)
  // TODO: field picture (query) : with | without : required no : Filter by picture
  // TODO: field missing (query) : include | only | exclude : required no : Missing question rows (open
  //       point P-12)
  // TODO: field late (query) : true : required no : Only questions waiting for review more than 48
  //       hours
  // TODO: field number (query) : integer : required no : The customer's question number
  // TODO: field sort (query) : number | status | topic | updatedAt : required no : Only names on the
  //       allow-list
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
