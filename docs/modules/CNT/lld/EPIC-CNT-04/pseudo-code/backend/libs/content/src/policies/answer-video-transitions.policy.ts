/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/policies/answer-video-transitions.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-001-BE-05
 * @story US-CNT04-001
 * @contract none (internal)
 * @slice 1  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT04-001-BE-05 | US-CNT04-001 | none (internal) | criteria AC-SEC-CNT04-48-07
 * @class AnswerVideoTransitions
 * @owasp A04 AC-SEC-CNT04-48-07
 * Control (A04): A video status change that is not allowed (retired to published without review) is refused and the state stays [Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)]
 * In plain words: Allowed moves of an answer video (section 4.2).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerVideoTransitions {

  /**
   * @story US-CNT04-001  @contract none (internal)  @subtask ST-CNT04-001-BE-05
   * In plain words: gives the move table
   * @dependencies none
   */
  table(): void {
    // TODO: Draft to InReview, InReview to Draft, InReview or Draft to Published, Published to
    //       Retired, Retired to Draft, Draft or Retired to Removed; Removed is final.
  }
}
