/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/policies/role-level.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-005-BE-04
 * @story US-STF01-005
 * @contract none
 * @slice 5  @action new  @kind policy
 */

/**
 * Class RTM: ST-STF01-005-BE-04 | US-STF01-005 | none | criteria AC-SEC-STF01-39-02
 * @class RoleLevelPolicy
 * In plain words: A user may act only at their own level or below.
 * @dependencies RoleCatalogue (ST-STF01-009-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RoleLevelPolicy {

  /**
   * @story US-STF01-005  @contract none  @subtask ST-STF01-005-BE-04
   * In plain words: refuses a role above the caller's own level
   * @dependencies RoleCatalogue (ST-STF01-009-BE-01)
   */
  assertMayGrant(): void {
    // TODO: 1 Read the level of the caller's role and of the role asked from RoleCatalogue; throw
    //       RoleNotAllowedException (403) when the role asked is higher.
    // TODO: 2 Used by invite, change role and the guard; the role comes from the verified token, never
    //       from the body (AC-SEC-STF01-39-02).
  }
}
