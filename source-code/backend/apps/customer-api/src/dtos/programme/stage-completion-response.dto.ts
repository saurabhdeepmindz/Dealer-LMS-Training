/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-006-BE-02
 * @story US-CUS03-006
 * @contract API-PRG-06
 * @slice 6  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS03-006-BE-02 | US-CUS03-006 | API-PRG-06 | criteria none of its own (platform controls apply)
 * @class StageCompletionResponseDto
 * In plain words: Names and checks the fields of API-PRG-06. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageCompletionResponseDto {
  // TODO: LLD says: (dto: counts, three stage states, next step)
  // TODO: The fields of API-PRG-06 (name, type, required, rule):
  // TODO: field stageId (path) : string : required yes : A stage of this tenant
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
