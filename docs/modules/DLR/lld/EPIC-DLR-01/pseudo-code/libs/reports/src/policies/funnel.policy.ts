/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/funnel.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-001-BE-06
 * @story US-DLR01-001
 * @contract TBD-DLR01-01 (TBD-Future)
 * @slice 1  @action new  @kind policy
 */

/**
 * Class RTM: ST-DLR01-001-BE-06 | US-DLR01-001 | TBD-DLR01-01 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class FunnelPolicy
 * In plain words: Keeps the rules of the funnel: four steps and a step is never larger than the one before.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FunnelPolicy {

  /**
   * @story US-DLR01-001  @contract TBD-DLR01-01 (TBD-Future)  @subtask ST-DLR01-001-BE-06
   * In plain words: return the four steps in order: Signed in, Awareness, Education, Assessment.
   * @dependencies none
   */
  steps(): void {
    // TODO: 1 Return the four steps in order: Signed in, Awareness, Education, Assessment.
    // TODO: 2 Attach the count of customers who reached each step; a step with no customers is 0, not
    //       missing.
  }

  /**
   * @story US-DLR01-001  @contract TBD-DLR01-01 (TBD-Future)  @subtask ST-DLR01-001-BE-06
   * In plain words: walk the steps in order and compare each with the one before it.
   * @dependencies none
   */
  assertNotLarger(): void {
    // TODO: 1 Walk the steps in order and compare each with the one before it.
    // TODO: 2 When a step is larger than the previous one, throw a defect error and write a
    //       security-log entry: the counting is wrong and the dashboard must not show it.
  }
}
