/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-number.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-002-BE-03
 * @story US-CNT02-002
 * @contract none (internal)
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT02-002-BE-03 | US-CNT02-002 | none (internal) | criteria none of its own (platform controls apply)
 * @class QuestionNumberService
 * In plain words: Gives and checks question numbers.
 * @dependencies QuestionRepository.nextNumber (ST-CNT02-001-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionNumberService {

  /**
   * @story US-CNT02-002  @contract none (internal)  @subtask ST-CNT02-002-BE-03
   * In plain words: gives the next free number
   * @dependencies QuestionRepository.nextNumber (ST-CNT02-001-BE-04)
   */
  assignNext(): void {
    // TODO: QuestionRepository.nextNumber for the tenant; unique on tenant and number so two saves at
    //       once never share a number.
  }

  /**
   * @story US-CNT02-002  @contract none (internal)  @subtask ST-CNT02-002-BE-03
   * In plain words: checks a number typed by the owner
   * @dependencies none
   */
  assertFree(): void {
    // TODO: Refuse a number already used by a question or kept by missing_question with the standard
    //       422.
  }
}
