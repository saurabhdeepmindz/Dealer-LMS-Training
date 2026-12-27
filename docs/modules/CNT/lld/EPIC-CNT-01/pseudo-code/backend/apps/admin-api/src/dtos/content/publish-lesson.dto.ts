/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/publish-lesson.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-004-BE-07
 * @story US-CNT01-004
 * @contract API-CNT-09, API-CNT-10, API-CNT-11
 * @slice 4  @action new  @kind dto
 */

/**
 * Class RTM: ST-CNT01-004-BE-07 | US-CNT01-004 | API-CNT-09, API-CNT-10, API-CNT-11 | criteria AC-SEC-CNT01-28-06
 * @class PublishLessonDto
 * In plain words: Names and checks the fields of API-CNT-09, API-CNT-10, API-CNT-11. Anything that is not listed is refused before any work starts.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublishLessonDto {
  // TODO: LLD says: (baseVersion)
  // TODO: The fields of API-CNT-09 (name, type, required, rule):
  // TODO: field lessonId (path) : string : required yes : A lesson of the tenant
  // TODO: Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names
  //       and tokens.
}
