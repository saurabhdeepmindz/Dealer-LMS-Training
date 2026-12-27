/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson-version-store.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-003-BE-02
 * @story US-CNT01-003
 * @contract none (internal)
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-003-BE-02 | US-CNT01-003 | none (internal) | criteria none of its own (platform controls apply)
 * @class LessonVersionStore
 * In plain words: Keeps every saved version of a lesson (T5).
 * @dependencies ContentVersionService.nextNumber (ST-CNT01-003-BE-04); LessonVersionRepository.find (ST-CNT01-002-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonVersionStore {

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-02
   * In plain words: adds a new version row
   * @dependencies ContentVersionService.nextNumber (ST-CNT01-003-BE-04)
   */
  append(): void {
    // TODO: Insert a version with the number from ContentVersionService.nextNumber, both languages,
    //       picture file id and who saved it; no earlier row is changed.
  }

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-02
   * In plain words: reads the published version
   * @dependencies LessonVersionRepository.find (ST-CNT01-002-BE-05)
   */
  readPublished(): void {
    // TODO: Read the version marked published for the lesson of the tenant with both languages and the
    //       picture; draft and unpublished versions are never returned.
  }

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-02
   * In plain words: marks one version as the published one
   * @dependencies none
   */
  markPublished(): void {
    // TODO: Set the published version of the lesson to the given number; the earlier published version
    //       stays in the history.
  }

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-02
   * In plain words: lists all versions of a lesson
   * @dependencies none
   */
  history(): void {
    // TODO: Return version number, saved at, saved by and status for every version, newest first.
  }

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-02
   * In plain words: gives the titles of lessons in one language
   * @dependencies none
   */
  titlesFor(): void {
    // TODO: Take the tenant, the lesson ids and the language; return a map lesson id to the title of
    //       the published version in that language (used by EPIC-CUS-06).
  }
}
