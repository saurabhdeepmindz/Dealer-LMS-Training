/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/create-question.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-002-BE-10
 * @story US-CNT02-002
 * @contract API-CNT-13, API-CNT-14, API-CNT-15
 * @slice 2  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT02-002-BE-10 | US-CNT02-002 | API-CNT-13, API-CNT-14, API-CNT-15 | criteria AC-SEC-CNT02-30-04
 * @class CreateQuestionDto
 * In plain words: Names and checks the fields of API-CNT-13, API-CNT-14, API-CNT-15. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateQuestionDto {
  // TODO: LLD says: (text, options, correctOption, topic, vehicleType, picture, reason, note)
  // TODO: The fields of API-CNT-13 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field number : integer : required no : The customer's number; kept as given; 1 to the
  //       highest number
  // TODO: field text : {en: string 1 to 500, hi: string 0 to 500} : required yes : English required
  // TODO: field options : three items, each {en, hi} : required yes : Three options (FR-045.6, CNT-30
  //       element 2; the contract text says four, open point P-1); none empty in English, no two equal in a
  //       language
  // TODO: field correct : 1 | 2 | 3 : required yes : Kept as given in the customer's file
  // TODO: field pictureFileId : string : required no : A finished upload (API-FIL-02)
  // TODO: field vehicleType : one of the six types : required yes : Suggested types for the tenant to
  //       confirm
  // TODO: field topic : string : required no : From the tenant's list
  // TODO: field reason : {en, hi} : required no : Shown after an answer only when the tenant switches
  //       it on
  // TODO: field readingNote : string up to 500 : required no : Where our reading of the answer key
  //       differs (open point P-11)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
