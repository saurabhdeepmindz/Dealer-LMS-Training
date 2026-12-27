/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/policies/reason-text.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-004-BE-08
 * @story US-TNT01-004
 * @contract none
 * @slice 4  @action new  @kind policy
 */

/**
 * Class RTM: ST-TNT01-004-BE-08 | US-TNT01-004 | none | criteria AC-SEC-TNT01-44-05
 * @class ReasonTextPolicy
 * @owasp A03 AC-SEC-TNT01-44-05
 * Control (A03): A reason with markup or line breaks is stored and shown as text; line breaks are removed from log lines [Reuse SafeHeaderValue, LogMasker (LLD-EPIC-PLT-01)]
 * In plain words: Cleans the reason typed for a suspend or an offboard.
 * @dependencies TenantsConfig (ST-TNT01-002-BE-13); SafeHeaderValue.clean (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03); LogMasker (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReasonTextPolicy {

  /**
   * @story US-TNT01-004  @contract none  @subtask ST-TNT01-004-BE-08
   * In plain words: returns the reason as plain text
   * @dependencies TenantsConfig (ST-TNT01-002-BE-13); SafeHeaderValue.clean (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03); LogMasker (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
   */
  clean(): void {
    // TODO: 1 Trim, refuse empty text and text longer than the reason length of TenantsConfig; keep
    //       markup as text (it is encoded on output).
    // TODO: 2 Remove line breaks from the version written to log lines (SafeHeaderValue.clean and
    //       LogMasker); the stored reason keeps its text (AC-SEC-TNT01-44-05).
  }
}
