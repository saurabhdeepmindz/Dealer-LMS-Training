/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/schemas/answerSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-011-FE-08
 * @story US-CUS06-011
 * @contract none
 * @slice 11  @action new  @kind schema
 * @hf HF-CUS-12-quiz-question.html  (states: main, answer-chosen, question-skipped, opened-from-the-review)
 */

/**
 * Class RTM: ST-CUS06-011-FE-08 | US-CUS06-011 | none | criteria none of its own (platform controls apply)
 * @class answerSchema
 * In plain words: Checks an answer before it is sent.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class answerSchema {

  /**
   * @story US-CUS06-011  @contract none  @subtask ST-CUS06-011-FE-08
   * In plain words: checks one answer
   * @dependencies none
   */
  parse(): void {
    // TODO: Accept option 1, 2, 3 or null (skipped) and a question id; refuse anything else with a
    //       field error; the server checks again.
  }
}
