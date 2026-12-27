/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/QuestionPicture/QuestionPicture.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-011-FE-03
 * @story US-CUS06-011
 * @contract none
 * @slice 11  @action new  @kind component
 * @hf HF-CUS-12-quiz-question.html  (states: main, answer-chosen, question-skipped, opened-from-the-review)
 */

/**
 * Class RTM: ST-CUS06-011-FE-03 | US-CUS06-011 | none | criteria none of its own (platform controls apply)
 * @class QuestionPicture
 * In plain words: The picture of a question, shown only when the question has one.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function QuestionPicture(): unknown {

  /**
   * @story US-CUS06-011  @contract none  @subtask ST-CUS06-011-FE-03
   * In plain words: the picture of a question, shown only when the question has one
   * @dependencies none
   */
  function render(): void {
    // TODO: 1 When the attempt gives a picture address, show it large above the options with a text
    //       alternative; when it gives none, draw nothing and leave no empty space.
    // TODO: 2 The address is the signed, time-limited one from the API; the component never builds an
    //       address itself.
  }
}
