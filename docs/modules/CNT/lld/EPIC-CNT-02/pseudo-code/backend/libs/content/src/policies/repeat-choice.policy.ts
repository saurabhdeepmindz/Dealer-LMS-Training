/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/policies/repeat-choice.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-005-BE-02
 * @story US-CNT02-005
 * @contract none (internal)
 * @slice 5  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT02-005-BE-02 | US-CNT02-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class RepeatChoicePolicy
 * In plain words: Decides what happens to a question number sent twice in one file.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RepeatChoicePolicy {

  /**
   * @story US-CNT02-005  @contract none (internal)  @subtask ST-CNT02-005-BE-02
   * In plain words: applies the owner's choice for a repeated number
   * @dependencies none
   */
  apply(): void {
    // TODO: 1 Take the repeat choice stored on the import: keep the first, skip the repeat, or replace
    //       with the later row.
    // TODO: 2 Return the rows to write and the numbers skipped, so that the report counts are the same
    //       as the load counts.
  }
}
