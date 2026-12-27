/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/policies/dealer-group.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-001-BE-08
 * @story US-TEN02-001
 * @contract none
 * @slice 1  @action new  @kind policy  @phase 1
 */

/**
 * Class RTM: ST-TEN02-001-BE-08 | US-TEN02-001 | none | criteria none of its own (platform controls apply)
 * @class DealerGroupPolicy
 * In plain words: Groups a dealer may belong to (pilot, control, region).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerGroupPolicy {

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-BE-08
   * In plain words: checks that a group is on the tenant list
   * @dependencies none
   */
  assertGroup(): void {
    // TODO: 1 Read the allowed groups with groupsOf; refuse a group not on the list with a field
    //       error.
    // TODO: 2 One group per dealer (point P-1).
  }

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-BE-08
   * In plain words: returns the groups of the tenant
   * @dependencies none
   */
  groupsOf(): void {
    // TODO: 1 Read the list from the tenant programme settings through TenantSettingsReader of
    //       LLD-EPIC-TEN-01 once it exists (point P-1).
    // TODO: 2 Until then return the fixed default list: large, small, control (suggested; the story
    //       names these three groups).
  }
}
