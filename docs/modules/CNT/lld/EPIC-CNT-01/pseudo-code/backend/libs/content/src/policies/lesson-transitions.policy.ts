/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/lesson-transitions.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-004-BE-02
 * @story US-CNT01-004
 * @contract none (internal)
 * @slice 4  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT01-004-BE-02 | US-CNT01-004 | none (internal) | criteria AC-SEC-CNT01-27-03
 * @class LessonTransitions
 * @owasp A04 AC-SEC-CNT01-27-03
 * Control (A04): Lesson status changes only by an allowed step (no publish of a deleted lesson, none without Hindi text) [Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)]
 * In plain words: The table of allowed lesson steps (the model for other content types).
 * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonTransitions {

  /**
   * @story US-CNT01-004  @contract none (internal)  @subtask ST-CNT01-004-BE-02
   * In plain words: lists the allowed steps
   * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
   */
  table(): void {
    // TODO: 1 Return the pairs from the status diagram: draft to inReview, inReview to draft, draft or
    //       inReview to published, published to draft, draft or inReview or published to deleted.
    // TODO: 2 StatusTransitionPolicy.assertAllowed reads this table; deleted has no way out
    //       (AC-SEC-CNT01-27-03).
  }
}
