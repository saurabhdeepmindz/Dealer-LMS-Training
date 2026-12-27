/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-005-BE-02
 * @story US-CUS03-005
 * @contract API-PRG-05
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS03-005-BE-02 | US-CUS03-005 | API-PRG-05 | criteria none of its own (platform controls apply)
 * @class VehicleModelQueryDto
 * In plain words: Names and checks the fields of API-PRG-05. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VehicleModelQueryDto {
  // TODO: LLD says: (dto: limit, cursor, search)
  // TODO: The fields of API-PRG-05 (name, type, required, rule):
  // TODO: field limit : integer 1 to 100, default 20 : required no : Page size
  // TODO: field cursor : string : required no : From the last answer
  // TODO: field search : string up to 50 : required no : Part of a model name
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
