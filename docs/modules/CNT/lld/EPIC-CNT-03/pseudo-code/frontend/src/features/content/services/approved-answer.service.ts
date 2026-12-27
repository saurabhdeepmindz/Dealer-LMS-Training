/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/services/approved-answer.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-010-FE-11
 * @story US-CNT03-010
 * @contract none (internal)
 * @slice 10  @action new  @kind api  (phase 2)
 * @hf HF-TEN-31-assistant-settings.html  (states: main, switch-off, limit-reached, no-approved-answers-yet, add-answer)
 */

/**
 * Class RTM: ST-CNT03-010-FE-11 | US-CNT03-010 | none (internal) | criteria none of its own (platform controls apply)
 * @class ApprovedAnswerApi
 * In plain words: The calls of the approved answers panel (API-CNT-18 to 21).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApprovedAnswerApi {

  /**
   * @story US-CNT03-010  @contract none (internal)  @subtask ST-CNT03-010-FE-11
   * In plain words: reads a page
   * @dependencies none
   */
  list(): void {
    // TODO: GET the list route with search, sort and cursor through the shared api client; return
    //       typed rows.
  }

  /**
   * @story US-CNT03-010  @contract none (internal)  @subtask ST-CNT03-010-FE-11
   * In plain words: adds an answer
   * @dependencies none
   */
  create(): void {
    // TODO: POST the create route (API-CNT-19) with an Idempotency-Key; return the Draft.
  }

  /**
   * @story US-CNT03-010  @contract none (internal)  @subtask ST-CNT03-010-FE-11
   * In plain words: saves an answer
   * @dependencies none
   */
  save(): void {
    // TODO: PUT the update route (API-CNT-20) with the base version and an Idempotency-Key.
  }

  /**
   * @story US-CNT03-010  @contract none (internal)  @subtask ST-CNT03-010-FE-11
   * In plain words: retires an answer
   * @dependencies none
   */
  remove(): void {
    // TODO: DELETE the route (API-CNT-21); expect 204.
  }
}
