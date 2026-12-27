/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/policies/question-transitions.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-003-BE-02
 * @story US-CNT02-003
 * @contract none (internal)
 * @slice 3  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT02-003-BE-02 | US-CNT02-003 | none (internal) | criteria AC-SEC-CNT02-29-05
 * @class QuestionTransitions
 * @owasp A04 AC-SEC-CNT02-29-05
 * Control (A04): A status step that is not allowed (archive of archived, publish of archived) is refused [Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)]
 * In plain words: The table of allowed question steps.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionTransitions {

  /**
   * @story US-CNT02-003  @contract none (internal)  @subtask ST-CNT02-003-BE-02
   * In plain words: lists the allowed steps
   * @dependencies none
   */
  table(): void {
    // TODO: 1 Return the pairs: draft to inReview, inReview to draft, inReview to published, published
    //       to draft (a new version), draft or published to archived.
    // TODO: 2 No row for archived to anything: restore is switched off (TBD-CNT02-02)
    //       (AC-SEC-CNT02-29-05).
  }
}
