/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-004-BE-02
 * @story US-CUS04-004
 * @contract API-AST-04
 * @slice 4  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS04-004-BE-02 | US-CUS04-004 | API-AST-04 | criteria none of its own (platform controls apply)
 * @class AskSpeechRequestDto
 * In plain words: Names and checks the fields of API-AST-04. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AskSpeechRequestDto {
  // TODO: LLD says: (dto: clip, language, Idempotency-Key header)
  // TODO: The fields of API-AST-04 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field file (multipart/form-data) : audio clip, at most 30 seconds (tenant setting) and the
  //       largest size allowed : required yes : The type is checked by content; the clip is turned into text
  //       and discarded
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
