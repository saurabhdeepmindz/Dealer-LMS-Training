/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/QuestionProgress/QuestionProgress.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-011-FE-05
 * @story US-CUS06-011
 * @contract none
 * @slice 11  @action new  @kind component
 * @hf HF-CUS-12-quiz-question.html  (states: main, answer-chosen, question-skipped, opened-from-the-review)
 */

/**
 * Class RTM: ST-CUS06-011-FE-05 | US-CUS06-011 | none | criteria none of its own (platform controls apply)
 * @class QuestionProgress
 * In plain words: The heading and markers of the question screen.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function QuestionProgress(): unknown {

  /**
   * @story US-CUS06-011  @contract none  @subtask ST-CUS06-011-FE-05
   * In plain words: the heading and markers of the question screen
   * @dependencies none
   */
  function render(): void {
    // TODO: 1 Show the heading Question n of N from the attempt and one marker per question: dark when
    //       answered, light when open.
    // TODO: 2 Numbers come from the attempt, not from the device.
  }
}
