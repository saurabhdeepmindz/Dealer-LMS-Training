/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/schemas/answerVideoSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-009-FE-15
 * @story US-CNT04-009
 * @contract none (internal)
 * @slice 9  @action new  @kind schema  (phase 2)
 * @hf HF-CNT-48-answer-videos.html  (states: main, no-videos-yet, upload-in-progress, file-refused)
 */

/**
 * Class RTM: ST-CNT04-009-FE-15 | US-CNT04-009 | none (internal) | criteria none of its own (platform controls apply)
 * @class AnswerVideoSchema
 * In plain words: Checks the video form before it is sent (CNT-48).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerVideoSchema {

  /**
   * @story US-CNT04-009  @contract none (internal)  @subtask ST-CNT04-009-FE-15
   * In plain words: checks the form
   * @dependencies none
   */
  parse(): void {
    // TODO: Require answer, language, title and file id; refuse anything else with a field error; the
    //       server checks again.
  }
}
