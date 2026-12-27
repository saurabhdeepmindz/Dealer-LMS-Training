/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/hazard-score.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-008-BE-02
 * @story US-CUS06-008
 * @contract none
 * @slice 8  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS06-008-BE-02 | US-CUS06-008 | none | criteria none of its own (platform controls apply)
 * @class HazardScorePolicy
 * In plain words: Scores one tap on a hazard clip (later phase, TBD-CUS06-07).
 * @dependencies TapInvalidException (ST-CUS06-008-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class HazardScorePolicy {

  /**
   * @story US-CUS06-008  @contract none  @subtask ST-CUS06-008-BE-02
   * In plain words: works out the points of one tap
   * @dependencies TapInvalidException (ST-CUS06-008-BE-04)
   */
  pointsFor(): void {
    // TODO: 1 Take the tap time and the hazard start and end of the clip; a time outside the clip
    //       throws TapInvalidException and scores nothing.
    // TODO: 2 A tap before the hazard starts scores 0; a tap after it starts scores more the earlier
    //       it is (the scale is a (suggested) five-step table, to confirm, P-3).
  }
}
