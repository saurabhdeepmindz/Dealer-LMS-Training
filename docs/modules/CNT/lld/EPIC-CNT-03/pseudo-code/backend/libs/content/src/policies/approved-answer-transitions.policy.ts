/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/policies/approved-answer-transitions.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-002-BE-04
 * @story US-CNT03-002
 * @contract none (internal)
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT03-002-BE-04 | US-CNT03-002 | none (internal) | criteria AC-SEC-CNT03-31-06
 * @class ApprovedAnswerTransitions
 * @owasp A04 AC-SEC-CNT03-31-06
 * Control (A04): A status change that is not an allowed step (retired to approved without review) is refused and the state is unchanged [Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)]
 * In plain words: Allowed moves of an approved answer (section 4.2).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApprovedAnswerTransitions {

  /**
   * @story US-CNT03-002  @contract none (internal)  @subtask ST-CNT03-002-BE-04
   * In plain words: gives the move table
   * @dependencies none
   */
  table(): void {
    // TODO: Draft to InReview, InReview to Draft (returned), InReview to Approved, Approved to Draft
    //       (new version), and Draft, InReview or Approved to Retired; Retired is final.
  }
}
