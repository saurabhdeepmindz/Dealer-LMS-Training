/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/services/question-normaliser.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-006-BE-05
 * @story US-CUS05-006
 * @contract none
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS05-006-BE-05 | US-CUS05-006 | none | criteria none of its own (platform controls apply)
 * @class QuestionNormaliser
 * In plain words: Makes the form of a question used to count the same question again.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionNormaliser {

  /**
   * @story US-CUS05-006  @contract none  @subtask ST-CUS05-006-BE-05
   * In plain words: normalises a question
   * @dependencies none
   */
  normalise(): void {
    // TODO: 1 Trim, lower-case and join the spaces; exact match after that ({blue}to confirm: TBD of
    //       the stories{/blue}).
    // TODO: 2 Return the normalised text; it is used only to find the record, never shown.
  }
}
