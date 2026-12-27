/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/dtos/content/register-video.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-002-BE-09
 * @story US-CNT04-002
 * @contract API-CNT-26
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT04-002-BE-09 | US-CNT04-002 | API-CNT-26 | criteria AC-SEC-CNT04-48-05
 * @class RegisterVideoDto
 * In plain words: Names and checks the fields of API-CNT-26. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RegisterVideoDto {
  // TODO: LLD says: (fileId, approvedAnswerId, language, title, category)
  // TODO: The fields of API-CNT-26 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field fileId : string : required yes : A finished upload of purpose answerVideo (API-FIL-02,
  //       owner US-CNT01-005)
  // TODO: field title : string 2 to 120 : required yes : Plain text
  // TODO: field category : faq | awareness | education | assessment : required yes : One of the four
  // TODO: field language : en | hi : required yes : A language the tenant offers
  // TODO: field answerId : string : required when category is faq : An approved answer of the same
  //       tenant (EPIC-CNT-03); one video for each answer and language
  // TODO: field lessonId : string : required no : A lesson that uses the same stored video (a link,
  //       not a copy)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
