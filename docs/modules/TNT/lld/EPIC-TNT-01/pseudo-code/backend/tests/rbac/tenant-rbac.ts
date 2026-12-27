/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/tests/rbac/tenant-rbac.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-004-BE-11
 * @story US-TNT01-004
 * @contract none
 * @slice 4  @action new  @kind test
 */

/**
 * Class RTM: ST-TNT01-004-BE-11 | US-TNT01-004 | none | criteria AC-SEC-TNT01-42-02
 * @class TenantRbacMatrix
 * @owasp A01 AC-SEC-TNT01-42-02
 * Control (A01): A hidden Suspend button is still refused when the API is called directly as that role [Reuse RbacMatrix (LLD-EPIC-PLT-01)]
 * In plain words: Entries of the tenant routes for the permission matrix test.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantRbacMatrix {

  /**
   * @story US-TNT01-004  @contract none  @subtask ST-TNT01-004-BE-11
   * In plain words: adds the tenant routes to the permission matrix
   * @dependencies none
   */
  register(): void {
    // TODO: Add API-PLT-01 to 06 with permission platform.tenants.*: allowed for Platform
    //       Administrator only; every other role and no session are refused with the standard error and a
    //       security-log entry (AC-SEC-TNT01-42-02).
  }
}
