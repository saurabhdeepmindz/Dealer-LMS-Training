/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/start-import.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-004-BE-11
 * @story US-CNT02-004
 * @contract API-CNT-30, API-CNT-31, API-CNT-33
 * @slice 4  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT02-004-BE-11 | US-CNT02-004 | API-CNT-30, API-CNT-31, API-CNT-33 | criteria AC-SEC-CNT02-40-03
 * @class StartImportDto
 * In plain words: Names and checks the fields of API-CNT-30, API-CNT-31, API-CNT-33. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StartImportDto {
  // TODO: LLD says: (fileId, zipFileId)
  // TODO: The fields of API-CNT-30 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field spreadsheetFileId : string : required yes : A finished upload of purpose importFile
  //       (API-FIL-02)
  // TODO: field picturesZipFileId : string : required no : Optional zip of pictures (open point P-7;
  //       the contract takes one file today)
  // TODO: field language : en | hi : required no : The language of the file; default en
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
