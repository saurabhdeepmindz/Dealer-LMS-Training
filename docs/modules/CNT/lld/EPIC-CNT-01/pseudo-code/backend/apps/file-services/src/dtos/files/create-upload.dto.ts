/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/file-services/src/dtos/files/create-upload.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-17
 * @story US-CNT01-005
 * @contract API-FIL-01, API-FIL-02, API-FIL-03
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT01-005-BE-17 | US-CNT01-005 | API-FIL-01, API-FIL-02, API-FIL-03 | criteria AC-SEC-CNT01-28-04
 * @class CreateUploadDto
 * In plain words: Names and checks the fields of API-FIL-01, API-FIL-02, API-FIL-03. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateUploadDto {
  // TODO: LLD says: (purpose, fileName, type, size)
  // TODO: The fields of API-FIL-01 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field purpose : lessonPicture | questionPicture | answerVideo | document | importFile |
  //       assistantPicture | vehiclePicture : required yes : Decides the allowed types and size
  // TODO: field fileName : string up to 120 : required yes : Plain characters only; never used as a
  //       path
  // TODO: field contentType : string : required yes : Checked again by content on API-FIL-02
  // TODO: field sizeBytes : integer : required yes : Lesson picture: JPEG or PNG up to 5 MB (open
  //       point P-11; the HF page says 2 MB)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
