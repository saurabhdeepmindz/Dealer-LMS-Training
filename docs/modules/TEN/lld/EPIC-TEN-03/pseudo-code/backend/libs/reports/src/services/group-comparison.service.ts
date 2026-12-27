/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/group-comparison.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-001-BE-06
 * @story US-TEN03-001
 * @contract none
 * @slice 1  @action new  @kind service  @phase 1
 */

/**
 * Class RTM: ST-TEN03-001-BE-06 | US-TEN03-001 | none | criteria none of its own (platform controls apply)
 * @class GroupComparison
 * In plain words: Pilot against control figures.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class GroupComparison {

  /**
   * @story US-TEN03-001  @contract none  @subtask ST-TEN03-001-BE-06
   * In plain words: groups the figures by pilot and control
   * @dependencies none
   */
  compare(): void {
    // TODO: 1 Take the figures per dealer and the group of each dealer (DealerGroupPolicy.groupsOf);
    //       add up registered, completed and pass rate per group.
    // TODO: 2 A group with no dealer is returned with zeros, not left out.
  }
}
