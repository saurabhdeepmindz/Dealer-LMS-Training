/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/frontend/src/features/content/components/ShownFirstCard/ShownFirstCard.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-009-FE-07
 * @story US-CNT04-009
 * @contract none (internal)
 * @slice 9  @action new  @kind component  (phase 2)
 * @hf HF-CNT-48-answer-videos.html  (states: main, no-videos-yet, upload-in-progress, file-refused)
 */

/**
 * Class RTM: ST-CNT04-009-FE-07 | US-CNT04-009 | none (internal) | criteria none of its own (platform controls apply)
 * @class ShownFirstCard
 * In plain words: Card for the questions shown first (CNT-48).
 * @dependencies AnswerVideoApi.replaceShownFirst (ST-CNT04-009-FE-14)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function ShownFirstCard(): unknown {

  /**
   * @story US-CNT04-009  @contract none (internal)  @subtask ST-CNT04-009-FE-07
   * In plain words: draws it
   * @dependencies AnswerVideoApi.replaceShownFirst (ST-CNT04-009-FE-14)
   */
  function render(): void {
    // TODO: Show up to 8 questions in order; allow reorder and removal; send the whole list through
    //       AnswerVideoApi.replaceShownFirst.
  }
}
