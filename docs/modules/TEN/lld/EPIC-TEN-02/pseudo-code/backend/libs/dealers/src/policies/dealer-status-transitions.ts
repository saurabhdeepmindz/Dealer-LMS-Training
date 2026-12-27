/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/policies/dealer-status-transitions.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-003-BE-01
 * @story US-TEN02-003
 * @contract none
 * @slice 3  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN02-003-BE-01 | US-TEN02-003 | none | criteria none of its own (platform controls apply)
 * @class DealerStatusTransitions
 * In plain words: Allowed steps between Active and Inactive.
 * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerStatusTransitions {

  /**
   * @story US-TEN02-003  @contract none  @subtask ST-TEN02-003-BE-01
   * In plain words: returns the table of allowed steps
   * @dependencies StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06)
   */
  table(): void {
    // TODO: Return: Active to Inactive and Inactive to Active; every other pair, including a repeat of
    //       the same state, is refused by StatusTransitionPolicy.assertAllowed with
    //       IllegalTransitionException (409).
  }
}
