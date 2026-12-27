/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/policies/short-code.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-06
 * @story US-TNT01-002
 * @contract none
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-TNT01-002-BE-06 | US-TNT01-002 | none | criteria AC-SEC-TNT01-43-02
 * @class ShortCodePolicy
 * @owasp A03 AC-SEC-TNT01-43-02
 * Control (A03): A wrong type, length, format or range names the field and saves nothing [Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)]
 * In plain words: Rules of the tenant short code.
 * @dependencies TenantsConfig (ST-TNT01-002-BE-13); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); TenantRepository.findByShortCode (ST-TNT01-001-BE-07); ShortCodeTakenException (ST-TNT01-002-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShortCodePolicy {

  /**
   * @story US-TNT01-002  @contract none  @subtask ST-TNT01-002-BE-06
   * In plain words: refuses a short code of the wrong shape
   * @dependencies TenantsConfig (ST-TNT01-002-BE-13); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
   */
  assertFormat(): void {
    // TODO: Letters only, length from TenantsConfig (3 to 6); a wrong code throws
    //       ValidationFailedException naming the field short code; nothing is saved (AC-SEC-TNT01-43-02).
  }

  /**
   * @story US-TNT01-002  @contract none  @subtask ST-TNT01-002-BE-06
   * In plain words: refuses a short code that is taken
   * @dependencies TenantRepository.findByShortCode (ST-TNT01-001-BE-07); ShortCodeTakenException (ST-TNT01-002-BE-12)
   */
  assertFree(): void {
    // TODO: Look up the code ignoring case (TenantRepository.findByShortCode); when found throw
    //       ShortCodeTakenException (SHORT_CODE_TAKEN) with the name of the owner tenant.
  }

  /**
   * @story US-TNT01-002  @contract none  @subtask ST-TNT01-002-BE-06
   * In plain words: compares a typed code with the real code
   * @dependencies none
   */
  matches(): void {
    // TODO: Compare the typed text with the stored code ignoring case and surrounding spaces; return
    //       true or false; used by offboarding as the typed confirmation.
  }
}
