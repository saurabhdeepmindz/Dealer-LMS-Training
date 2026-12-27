/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/language-model/src/adapters/answer-provider.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-05
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action OutsideCallClient  @kind service
 */

/**
 * Class RTM: ST-INT02-006-BE-05 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class AnswerProviderAdapter
 * In plain words: The adapter of the language-model provider for fallback answers.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerProviderAdapter {

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-05
   * In plain words: do a light call to the provider; return pass or fail with a safe reason.
   * @dependencies none
   */
  check(): void {
    // TODO: Do a light call to the provider; return pass or fail with a safe reason.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-05
   * In plain words: send the question and the allowed context; return the answer text or a failure with a safe reason.
   * @dependencies none
   */
  answer(): void {
    // TODO: 1 Send the question and the allowed context; return the answer text or a failure with a
    //       safe reason.
    // TODO: 2 Time limit 10 seconds; the question and answer are not logged.
  }
}
