/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/tier-condition.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-002-BE-02
 * @story US-RWD01-002
 * @contract TBD-RWD01-03 (TBD-Future)
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-RWD01-002-BE-02 | US-RWD01-002 | TBD-RWD01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TierConditionPolicy
 * In plain words: Keeps the fixed condition of each tier in one place; the tenant cannot change it.
 * @dependencies TierNotFoundException (ST-RWD01-001-BE-08); StageProgressReaderPort (ST-RWD01-002-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TierConditionPolicy {

  /**
   * @story US-RWD01-002  @contract TBD-RWD01-03 (TBD-Future)  @subtask ST-RWD01-002-BE-02
   * In plain words: return the condition of the tier: tier 1 Awareness finished; tier 2 Awareness and Education finished; tier 3 all three pillars finished with the assessment passed.
   * @dependencies TierNotFoundException (ST-RWD01-001-BE-08)
   */
  conditionOf(): void {
    // TODO: 1 Return the condition of the tier: tier 1 Awareness finished; tier 2 Awareness and
    //       Education finished; tier 3 all three pillars finished with the assessment passed.
    // TODO: 2 A tier number that is not 1, 2 or 3 is a defect: throw TierNotFoundException.
  }

  /**
   * @story US-RWD01-002  @contract TBD-RWD01-03 (TBD-Future)  @subtask ST-RWD01-002-BE-02
   * In plain words: read the stages finished and the assessment result of the customer through StageProgressReaderPort (stagesCompleted, assessmentPassed).
   * @dependencies StageProgressReaderPort (ST-RWD01-002-BE-03)
   */
  isMet(): void {
    // TODO: 1 Read the stages finished and the assessment result of the customer through
    //       StageProgressReaderPort (stagesCompleted, assessmentPassed).
    // TODO: 2 Compare them with conditionOf(tier); return true only when every stage of the condition
    //       is finished (and, for tier 3, the assessment is passed).
    // TODO: 3 Return false when the port gives nothing for the customer; never guess a stage as
    //       finished.
  }
}
