/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/store/quiz.store.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-011-FE-09
 * @story US-CUS06-011
 * @contract none
 * @slice 11  @action new  @kind store
 * @hf HF-CUS-12-quiz-question.html  (states: main, answer-chosen, question-skipped, opened-from-the-review)
 */

/**
 * Class RTM: ST-CUS06-011-FE-09 | US-CUS06-011 | none | criteria none of its own (platform controls apply)
 * @class QuizStore
 * In plain words: Keeps the position of the quiz on the device.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuizStore {

  /**
   * @story US-CUS06-011  @contract none  @subtask ST-CUS06-011-FE-09
   * In plain words: remembers the question number open now
   * @dependencies none
   */
  setCurrent(): void {
    // TODO: Store the number only; the answers stay on the server (F9). Clear it on submit and on a
    //       new attempt.
  }

  /**
   * @story US-CUS06-011  @contract none  @subtask ST-CUS06-011-FE-09
   * In plain words: remembers the answer being saved
   * @dependencies none
   */
  setPending(): void {
    // TODO: Store the question and option while the save call runs so that the screen can show the
    //       saving state; clear it when the call ends.
  }
}
