/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/answer.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-004-BE-03
 * @story US-CUS06-004
 * @contract none
 * @slice 4  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS06-004-BE-03 | US-CUS06-004 | none | criteria none of its own (platform controls apply)
 * @class AnswerTransformer
 * In plain words: Shapes the answer of the save call so that only the saved state leaves.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerTransformer {

  /**
   * @story US-CUS06-004  @contract none  @subtask ST-CUS06-004-BE-03
   * In plain words: returns the saved state of one question
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toView(): void {
    // TODO: 1 Call ResponseMapper.map with the shape: questionId, number, option (or skipped),
    //       answeredCount, skippedCount.
    // TODO: 2 Never add a right or wrong message, the correct option or any score (FR-027.8;
    //       right-answer display is not in the contract, TBD-CUS06-04).
  }
}
