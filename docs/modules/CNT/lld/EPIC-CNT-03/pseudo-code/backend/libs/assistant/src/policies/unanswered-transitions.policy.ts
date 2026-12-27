/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/assistant/src/policies/unanswered-transitions.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-005-BE-03
 * @story US-CNT03-005
 * @contract none (internal)
 * @slice 5  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT03-005-BE-03 | US-CNT03-005 | none (internal) | criteria AC-SEC-CNT03-32-06
 * @class UnansweredTransitions
 * In plain words: Allowed moves of an unanswered question.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UnansweredTransitions {

  /**
   * @story US-CNT03-005  @contract none (internal)  @subtask ST-CNT03-005-BE-03
   * In plain words: gives the move table
   * @dependencies none
   */
  table(): void {
    // TODO: ToReview to AddedAsDraft (resolve addAsAnswer), ToReview to NotRelevant (resolve
    //       notRelevant), ToReview to Flagged and Flagged to ToReview (flag); AddedAsDraft and NotRelevant
    //       are final, so a repeat is refused without change.
  }
}
