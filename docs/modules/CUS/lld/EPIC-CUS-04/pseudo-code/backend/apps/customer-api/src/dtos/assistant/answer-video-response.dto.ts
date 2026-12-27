/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/answer-video-response.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-005-BE-02
 * @story US-CUS04-005
 * @contract API-AST-05
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS04-005-BE-02 | US-CUS04-005 | API-AST-05 | criteria none of its own (platform controls apply)
 * @class AnswerVideoResponseDto
 * In plain words: Names and checks the fields of API-AST-05. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerVideoResponseDto {
  // TODO: LLD says: (dto: address, expires at)
  // TODO: The fields of API-AST-05 (name, type, required, rule):
  // TODO: field answerId (path) : string : required yes : From the answer of API-AST-03 or API-AST-04
  //       (the contract answer has no such id yet, TBD-CUS04-02)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
