/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/dtos/content/shown-first.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-004-BE-05
 * @story US-CNT04-004
 * @contract API-CNT-29
 * @slice 4  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT04-004-BE-05 | US-CNT04-004 | API-CNT-29 | criteria none of its own (platform controls apply)
 * @class ShownFirstDto
 * In plain words: Names and checks the fields of API-CNT-29. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShownFirstDto {
  // TODO: LLD says: (videoIds, at most 8)
  // TODO: The fields of API-CNT-29 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field videoIds : array of up to 8 video ids, in the order shown : required yes : One list
  //       for all languages (open point P-4); only published videos linked to an approved answer
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
