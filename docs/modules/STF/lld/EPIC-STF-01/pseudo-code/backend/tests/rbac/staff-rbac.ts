/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/tests/rbac/staff-rbac.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-009-BE-09
 * @story US-STF01-009
 * @contract none
 * @slice 9  @action new  @kind test
 */

/**
 * Class RTM: ST-STF01-009-BE-09 | US-STF01-009 | none | criteria AC-SEC-STF01-39-01
 * @class StaffRbacMatrix
 * @owasp A01 AC-SEC-STF01-39-01
 * Control (A01): A hidden button is still refused when the API is called directly as that role [Reuse RbacMatrix, RouteGuard (LLD-EPIC-PLT-01)]
 * In plain words: Entries of the staff routes for the permission matrix test.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffRbacMatrix {

  /**
   * @story US-STF01-009  @contract none  @subtask ST-STF01-009-BE-09
   * In plain words: adds the staff routes to the permission matrix
   * @dependencies none
   */
  register(): void {
    // TODO: 1 Add every staff route (API-ACC-01 to 07, API-STA-03, 04, 08) with the roles that may
    //       call it; every other role and a call with no session are refused with the standard error
    //       (AC-SEC-STF01-39-01).
    // TODO: 2 Each refusal gives a security-log entry.
  }
}
