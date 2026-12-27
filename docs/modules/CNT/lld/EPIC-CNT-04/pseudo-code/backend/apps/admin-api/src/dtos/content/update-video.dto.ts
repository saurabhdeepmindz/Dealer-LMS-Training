/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/dtos/content/update-video.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-003-BE-05
 * @story US-CNT04-003
 * @contract API-CNT-27, API-CNT-28
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT04-003-BE-05 | US-CNT04-003 | API-CNT-27, API-CNT-28 | criteria AC-SEC-CNT04-48-05
 * @class UpdateVideoDto
 * In plain words: Names and checks the fields of API-CNT-27, API-CNT-28. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UpdateVideoDto {
  // TODO: LLD says: (title, category, state, approvedAnswerId)
  // TODO: The fields of API-CNT-27 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field videoId (path) : string : required yes : A video of the tenant
  // TODO: field baseVersion : integer : required yes : The version the page opened
  // TODO: field title / answerId / language : as API-CNT-26 : required no : Only what changes
  // TODO: field status : draft | inReview | published | retired : required no : Publish needs a linked
  //       approved answer; who reviews and who publishes is not agreed (open point P-2)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
