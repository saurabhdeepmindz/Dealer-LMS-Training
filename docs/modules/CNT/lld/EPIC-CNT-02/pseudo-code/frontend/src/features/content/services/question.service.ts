/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/services/question.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-006-FE-09
 * @story US-CNT02-006
 * @contract none (internal)
 * @slice 6  @action new  @kind api
 * @hf HF-CNT-29-quiz-question-bank.html  (states: main, no-questions-yet, no-match-for-the-filters, archived-questions)
 */

/**
 * Class RTM: ST-CNT02-006-FE-09 | US-CNT02-006 | none (internal) | criteria none of its own (platform controls apply)
 * @class QuestionApi
 * In plain words: The calls of the question screens.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionApi {

  /**
   * @story US-CNT02-006  @contract none (internal)  @subtask ST-CNT02-006-FE-09
   * In plain words: lists questions
   * @dependencies none
   */
  list(): void {
    // TODO: GET API-CNT-12 with the filter and page; return the page and the tile counts.
  }

  /**
   * @story US-CNT02-006  @contract none (internal)  @subtask ST-CNT02-006-FE-09
   * In plain words: opens one question
   * @dependencies none
   */
  open(): void {
    // TODO: GET API-CNT-14 with the question id; return both languages, options, correct option,
    //       picture and versions.
  }

  /**
   * @story US-CNT02-006  @contract none (internal)  @subtask ST-CNT02-006-FE-09
   * In plain words: creates a question
   * @dependencies none
   */
  create(): void {
    // TODO: POST API-CNT-13 with a new Idempotency-Key.
  }

  /**
   * @story US-CNT02-006  @contract none (internal)  @subtask ST-CNT02-006-FE-09
   * In plain words: saves a question
   * @dependencies none
   */
  save(): void {
    // TODO: PATCH API-CNT-15 with the base version and an Idempotency-Key; a 409 shows a reload
    //       message.
  }

  /**
   * @story US-CNT02-006  @contract none (internal)  @subtask ST-CNT02-006-FE-09
   * In plain words: publishes a question
   * @dependencies none
   */
  publish(): void {
    // TODO: POST API-CNT-16 with an Idempotency-Key; a refusal for a wrong approver is passed on.
  }

  /**
   * @story US-CNT02-006  @contract none (internal)  @subtask ST-CNT02-006-FE-09
   * In plain words: archives a question
   * @dependencies none
   */
  archive(): void {
    // TODO: POST API-CNT-17 with an Idempotency-Key.
  }
}
