/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/score-status.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-008-BE-05
 * @story US-DLR01-008
 * @contract TBD-DLR01-13 (TBD-Future)
 * @slice 8  @action new  @kind policy
 */

/**
 * Class RTM: ST-DLR01-008-BE-05 | US-DLR01-008 | TBD-DLR01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoreStatusPolicy
 * In plain words: Keeps the rule of what the report says about a month.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoreStatusPolicy {

  /**
   * @story US-DLR01-008  @contract TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-008-BE-05
   * In plain words: no formula set for the tenant: return not set.
   * @dependencies none
   */
  statusOf(): void {
    // TODO: 1 No formula set for the tenant: return not set.
    // TODO: 2 Month not closed yet: return in progress (no number, not ranked).
    // TODO: 3 Month closed with a state no_data or no stored score: return not available.
    // TODO: 4 Otherwise return available.
  }
}
