/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/services/lesson.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-008-FE-14
 * @story US-CNT01-008
 * @contract none (internal)
 * @slice 8  @action new  @kind api
 * @hf HF-CNT-27-stages-and-lessons-list.html  (states: main, no-lessons-in-a-stage, filter-with-no-match)
 */

/**
 * Class RTM: ST-CNT01-008-FE-14 | US-CNT01-008 | none (internal) | criteria none of its own (platform controls apply)
 * @class LessonApi
 * In plain words: The calls of the lesson screens.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonApi {

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-14
   * In plain words: lists lessons
   * @dependencies none
   */
  list(): void {
    // TODO: GET API-CNT-05 through the shared api client with search, status and page; return the
    //       typed page.
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-14
   * In plain words: opens one lesson
   * @dependencies none
   */
  open(): void {
    // TODO: GET API-CNT-07 with the lesson id; return both languages, picture, status and versions.
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-14
   * In plain words: creates a lesson
   * @dependencies none
   */
  create(): void {
    // TODO: POST API-CNT-06 with a new Idempotency-Key; return the lesson.
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-14
   * In plain words: saves a lesson
   * @dependencies none
   */
  save(): void {
    // TODO: PATCH API-CNT-08 with the base version and an Idempotency-Key; a 409 is passed to the page
    //       as a reload message.
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-14
   * In plain words: publishes a lesson
   * @dependencies none
   */
  publish(): void {
    // TODO: POST API-CNT-10 with an Idempotency-Key; a 422 for missing Hindi is passed on with its
    //       field name.
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-14
   * In plain words: unpublishes a lesson
   * @dependencies none
   */
  unpublish(): void {
    // TODO: POST API-CNT-11 with an Idempotency-Key.
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-14
   * In plain words: deletes a lesson
   * @dependencies none
   */
  remove(): void {
    // TODO: DELETE API-CNT-09 with an Idempotency-Key.
  }
}
