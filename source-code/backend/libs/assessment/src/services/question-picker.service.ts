/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/question-picker.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-002-BE-03
 * @story US-CUS06-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS06-002-BE-03 | US-CUS06-002 | none | criteria AC-SEC-CUS-12-01
 * @class QuestionPicker
 * In plain words: Does one job of the story: platform draws the questions and starts an attempt. In short: shuffle the unseen candidates with SecureRandom, then the seen ones; take the number set; no question twice. When fewer candidates than the number set remain, throw ...
 * @dependencies SecureRandom.bytes (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionPicker {

  /**
   * @story US-CUS06-002  @contract none  @subtask ST-CUS06-002-BE-03
   * In plain words: shuffle the unseen candidates with SecureRandom, then the seen ones; take the number set; no question twice. When fewer candidates than the number set remain, throw ...
   * @dependencies SecureRandom.bytes (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01)
   */
  pick(): void {
    // TODO: Shuffle the unseen candidates with SecureRandom, then the seen ones; take the number set;
    //       no question twice. When fewer candidates than the number set remain, throw
    //       NotEnoughQuestionsException.
  }
}
