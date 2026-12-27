/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/rbac/rewards-restricted-actions.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-012-BE-01
 * @story US-RWD01-012
 * @contract none
 * @slice 12  @action new  @kind test
 */

/**
 * Class RTM: ST-RWD01-012-BE-01 | US-RWD01-012 | none | criteria none of its own (platform controls apply)
 * @class RewardsRestrictedActions
 * In plain words: The list of routes of this epic with the roles allowed and refused, read by the test matrix.
 * @dependencies RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RewardsRestrictedActions {

  /**
   * @story US-RWD01-012  @contract none  @subtask ST-RWD01-012-BE-01
   * In plain words: return one row for each route of stories 1 to 11: route, allowed roles, refused roles.
   * @dependencies RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17)
   */
  list(): void {
    // TODO: 1 Return one row for each route of stories 1 to 11: route, allowed roles, refused roles.
    // TODO: 2 A new route is added here in the same change; RbacMatrix.forEachRestrictedAction reads
    //       this list.
  }
}
