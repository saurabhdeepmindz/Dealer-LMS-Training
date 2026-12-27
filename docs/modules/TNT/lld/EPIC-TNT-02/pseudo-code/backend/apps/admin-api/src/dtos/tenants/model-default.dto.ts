/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/tenants/model-default.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-001-BE-02
 * @story US-TNT02-001
 * @contract API-PLT-08
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-TNT02-001-BE-02 | US-TNT02-001 | API-PLT-08 | criteria AC-SEC-TNT02-45-04
 * @class ModelDefaultDto
 * In plain words: Names and checks the fields of API-PLT-08. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ModelDefaultDto {
  // TODO: LLD says: (request and result classes)
  // TODO: The fields of API-PLT-08 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field answerEngine : catalogue id : required yes : In the catalogue; none of the four parts
  //       may be empty
  // TODO: field speechIn : catalogue id : required yes : Speech to text
  // TODO: field speechOut : catalogue id : required yes : Text to speech
  // TODO: field avatar : catalogue id : required yes : In the catalogue
  // TODO: field fallbackModel : catalogue id : required no : The language-model fallback model
  //       (FR-005.6)
  // TODO: field voiceLengthSeconds : integer 30 to 1800 : required yes : Default 300; a whole number
  // TODO: field version : integer : required yes : The version read with API-PLT-07; a stale value is
  //       refused
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
