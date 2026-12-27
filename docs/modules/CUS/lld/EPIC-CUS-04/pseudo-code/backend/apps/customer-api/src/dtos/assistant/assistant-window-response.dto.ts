/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-001-BE-03
 * @story US-CUS04-001
 * @contract API-AST-01
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS04-001-BE-03 | US-CUS04-001 | API-AST-01 | criteria none of its own (platform controls apply)
 * @class AssistantWindowResponseDto
 * In plain words: Names and checks the fields of API-AST-01. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantWindowResponseDto {
  // TODO: LLD says: (dto: name, picture, label, welcome, suggested, limits)
  // TODO: The fields of API-AST-01 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field language : en | hi : required no : Defaults to the customer's saved language
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
