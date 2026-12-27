/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/CompanyStep/CompanyStep.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-010-FE-02
 * @story US-TNT01-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-PLT-43-create-a-tenant.html  (states: main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created)
 */

/**
 * Class RTM: ST-TNT01-010-FE-02 | US-TNT01-010 | none | criteria none of its own (platform controls apply)
 * @class CompanyStep
 * In plain words: Step 1 of the wizard: company fields and short code.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function CompanyStep(): unknown {

  /**
   * @story US-TNT01-010  @contract none  @subtask ST-TNT01-010-FE-02
   * In plain words: step 1 of the wizard: company fields and short code
   * @dependencies none
   */
  function render(): void {
    // TODO: Draw company name, short code, region and language; show the error text under the field
    //       from createTenantSchema or the server answer; the short code is shown in capitals only for
    //       display.
  }
}
