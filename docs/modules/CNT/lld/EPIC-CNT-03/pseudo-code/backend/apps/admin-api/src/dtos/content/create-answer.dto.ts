/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/create-answer.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-002-BE-07
 * @story US-CNT03-002
 * @contract API-CNT-19, API-CNT-20
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT03-002-BE-07 | US-CNT03-002 | API-CNT-19, API-CNT-20 | criteria AC-SEC-CNT03-31-04
 * @class CreateAnswerDto
 * In plain words: Names and checks the fields of API-CNT-19, API-CNT-20. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateAnswerDto {
  // TODO: LLD says: (question, text per language, topic, suggested)
  // TODO: The fields of API-CNT-19 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field question : {en: string 3 to 300, hi: string 0 to 300} : required yes : The customer
  //       question wording, English required
  // TODO: field text : {en: string 10 to 1000, hi: string 0 to 1000} : required yes : English
  //       required, at least 10 characters
  // TODO: field topic : string : required no : From the tenant's topic list; a topic not in the list
  //       is refused
  // TODO: field status : draft | inReview : required no : Default draft
  // TODO: field fromItemId : string : required no : The unanswered item this answer came from
  //       (API-CNT-23)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
