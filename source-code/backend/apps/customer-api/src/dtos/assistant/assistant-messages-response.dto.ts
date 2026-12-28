/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-006-BE-02
 * @story US-CUS04-006
 * @contract API-AST-06
 * @slice 6  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS04-006-BE-02 | US-CUS04-006 | API-AST-06 | criteria none of its own (platform controls apply)
 * @class AssistantMessagesResponseDto
 * In plain words: Names and checks the fields of API-AST-06. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantMessagesResponseDto {
  // TODO: LLD says: (dto: messages per language, times)
  // TODO: The fields of API-AST-06 (name, type, required, rule):
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
