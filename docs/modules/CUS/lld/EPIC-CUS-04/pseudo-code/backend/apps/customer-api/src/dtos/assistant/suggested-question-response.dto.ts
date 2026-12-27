/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-002-BE-03
 * @story US-CUS04-002
 * @contract API-AST-02
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS04-002-BE-03 | US-CUS04-002 | API-AST-02 | criteria none of its own (platform controls apply)
 * @class SuggestedQuestionResponseDto
 * In plain words: Names and checks the fields of API-AST-02. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SuggestedQuestionResponseDto {
  // TODO: LLD says: (dto: questions, topics, next cursor, total)
  // TODO: The fields of API-AST-02 (name, type, required, rule):
  // TODO: field limit : integer 1 to 100, default 20 : required no : Page size; the screen asks for 8
  //       at a time
  // TODO: field cursor : string : required no : From the last answer
  // TODO: field search : string up to 50 : required no : Part of a question; used for the matching
  //       questions under the text box
  // TODO: field topic : string : required no : A topic of the tenant; also used for the related
  //       questions after an answer
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
