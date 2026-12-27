/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/programme-response.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-001-BE-03
 * @story US-CUS03-001
 * @contract API-PRG-01
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS03-001-BE-03 | US-CUS03-001 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class ProgrammeResponseDto
 * In plain words: Names and checks the fields of API-PRG-01. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeResponseDto {
  // TODO: LLD says: (dto: version, unlockInOrder, stages, parts)
  // TODO: The fields of API-PRG-01 (name, type, required, rule):
  // TODO: field If-None-Match (header) : string : required no : The ETag of the version the screen
  //       already holds; an unchanged programme answers 304
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
