/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/services/stage.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-008-FE-13
 * @story US-CNT01-008
 * @contract none (internal)
 * @slice 8  @action new  @kind api
 * @hf HF-CNT-27-stages-and-lessons-list.html  (states: main, no-lessons-in-a-stage, filter-with-no-match)
 */

/**
 * Class RTM: ST-CNT01-008-FE-13 | US-CNT01-008 | none (internal) | criteria none of its own (platform controls apply)
 * @class StageApi
 * In plain words: The calls of the stage screens.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageApi {

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-13
   * In plain words: lists stages
   * @dependencies none
   */
  list(): void {
    // TODO: GET API-CNT-01 and return the stage tree.
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-13
   * In plain words: adds a stage
   * @dependencies none
   */
  create(): void {
    // TODO: POST API-CNT-02 with the name and a new Idempotency-Key.
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-13
   * In plain words: renames a stage
   * @dependencies none
   */
  rename(): void {
    // TODO: PATCH API-CNT-03 with the new name.
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-13
   * In plain words: moves a stage
   * @dependencies none
   */
  move(): void {
    // TODO: PATCH API-CNT-03 with the direction (up or down).
  }

  /**
   * @story US-CNT01-008  @contract none (internal)  @subtask ST-CNT01-008-FE-13
   * In plain words: removes a stage
   * @dependencies none
   */
  remove(): void {
    // TODO: DELETE API-CNT-04; a 409 (stage not empty) is passed to the page as a message.
  }
}
