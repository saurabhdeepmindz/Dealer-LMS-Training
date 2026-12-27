/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/scripts/security-gates/check-tenant-tables.cjs
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-007-IN-01
 * @story US-TNT01-007
 * @contract none
 * @slice 7  @action new  @kind other
 */

/**
 * Class RTM: ST-TNT01-007-IN-01 | US-TNT01-007 | none | criteria none of its own (platform controls apply)
 * @class TenantTableCheck
 * @owasp A01 AC-SEC-TNT01-X-02
 * Control (A01): A query without the tenant filter returns no rows of another tenant because the database refuses [Reuse RlsSession, TenantPolicyBuilder (LLD-EPIC-PLT-01)]
 * In plain words: Part of the story.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12); RlsSession.bind (LLD-EPIC-PLT-01, ST-PLT01-001-BE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantTableCheck {

  /**
   * @story US-TNT01-007  @contract none  @subtask ST-TNT01-007-IN-01
   * In plain words: build gate: every migration that adds a tenant-owned table has tenant_id and calls TenantPolicyBuilder.apply; a query without the filter returns no rows of another tenant because of the ...
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12); RlsSession.bind (LLD-EPIC-PLT-01, ST-PLT01-001-BE-11)
   */
  run(): void {
    // TODO: Build gate: every migration that adds a tenant-owned table has tenant_id and calls
    //       TenantPolicyBuilder.apply; a query without the filter returns no rows of another tenant because
    //       of the row-level policy (RlsSession.bind). Tables of the platform itself are on a short list.
  }
}
