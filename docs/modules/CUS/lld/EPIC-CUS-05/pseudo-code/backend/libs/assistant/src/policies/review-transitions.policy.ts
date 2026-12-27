/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/policies/review-transitions.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-008-BE-04
 * @story US-CUS05-008
 * @contract none
 * @slice 8  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS05-008-BE-04 | US-CUS05-008 | none | criteria AC-SEC-CUS-05-X-03
 * @class ReviewTransitions
 * In plain words: The table of allowed steps of a fallback review.
 * @dependencies StatusTransitionPolicy (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReviewTransitions {

  /**
   * @story US-CUS05-008  @contract none  @subtask ST-CUS05-008-BE-04
   * In plain words: gives the allowed steps
   * @dependencies StatusTransitionPolicy (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01)
   */
  table(): void {
    // TODO: FLAGGED may go to APPROVED or UNSAFE; APPROVED and UNSAFE are final (a closed review gives
    //       the illegal-step error through StatusTransitionPolicy).
  }
}
