/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/update-lesson.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-003-BE-12
 * @story US-CNT01-003
 * @contract API-CNT-06, API-CNT-08
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT01-003-BE-12 | US-CNT01-003 | API-CNT-06, API-CNT-08 | criteria AC-SEC-CNT01-28-04
 * @class UpdateLessonDto
 * In plain words: Names and checks the fields of API-CNT-06, API-CNT-08. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UpdateLessonDto {
  // TODO: LLD says: (baseVersion, fields, status, position)
  // TODO: The fields of API-CNT-06 (name, type, required, rule):
  // TODO: field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for
  //       each action; a repeat returns the first result with no second effect
  // TODO: field stageId : string : required yes : A stage of the tenant's list
  // TODO: field title : {en: string 1 to 60, hi: string 0 to 60} : required yes : English required;
  //       the HF page has a Hindi title field, the epic one title (see notes)
  // TODO: field text : {en: string 20 to 5000, hi: string 0 to 5000} : required yes : English
  //       required; limits from the HF page (20) and open point P-9 (5,000)
  // TODO: field pictureFileId : string : required no : A finished upload (API-FIL-02)
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
