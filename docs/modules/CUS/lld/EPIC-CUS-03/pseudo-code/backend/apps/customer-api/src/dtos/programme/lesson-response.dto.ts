/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/lesson-response.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-003-BE-03
 * @story US-CUS03-003
 * @contract API-PRG-03
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS03-003-BE-03 | US-CUS03-003 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class LessonResponseDto
 * In plain words: Names and checks the fields of API-PRG-03. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonResponseDto {
  // TODO: LLD says: (dto: lesson, tips, pictures, tip states)
  // TODO: The fields of API-PRG-03 (name, type, required, rule):
  // TODO: field lessonId (path) : string : required yes : A lesson of the customer's tenant
  // TODO: field language (query) : en | hi : required no : Default is the customer's saved language
  // TODO: field modelId (query) : string : required no : Suggested (contract gap, TBD-CUS03-03): the
  //       vehicle model chosen for the Education lesson; must be in the tenant's list
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
