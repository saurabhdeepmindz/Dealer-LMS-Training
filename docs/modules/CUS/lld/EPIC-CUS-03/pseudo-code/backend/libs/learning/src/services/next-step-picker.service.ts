/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/next-step-picker.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-002-BE-03
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-002-BE-03 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class NextStepPicker
 * In plain words: Does one job of the story: platform works out each stage's state, the next step and the unlock order. In short: take the first open stage, then its first lesson that has an unseen or skipped tip; when all stages are done return none.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NextStepPicker {

  /**
   * @story US-CUS03-002  @contract none  @subtask ST-CUS03-002-BE-03
   * In plain words: take the first open stage, then its first lesson that has an unseen or skipped tip; when all stages are done return none.
   * @dependencies none
   */
  pick(): void {
    // TODO: Take the first open stage, then its first lesson that has an unseen or skipped tip; when
    //       all stages are done return none.
  }
}
