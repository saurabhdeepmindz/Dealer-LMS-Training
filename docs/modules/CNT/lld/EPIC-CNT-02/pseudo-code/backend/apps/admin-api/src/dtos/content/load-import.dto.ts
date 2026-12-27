/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/load-import.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-005-BE-09
 * @story US-CNT02-005
 * @contract API-CNT-32
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT02-005-BE-09 | US-CNT02-005 | API-CNT-32 | criteria none of its own (platform controls apply)
 * @class LoadImportDto
 * In plain words: Names and checks the fields of API-CNT-32. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LoadImportDto {
  // TODO: LLD says: (repeatChoice)
  // TODO: The fields of API-CNT-32 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field importId (path) : string : required yes : A checked import of the tenant
  // TODO: field repeats : skip | loadBoth : required no : Default skip (open point P-4)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
