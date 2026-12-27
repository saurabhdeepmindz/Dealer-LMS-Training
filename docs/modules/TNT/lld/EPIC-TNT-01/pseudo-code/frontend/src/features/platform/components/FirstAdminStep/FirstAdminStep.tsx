/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/FirstAdminStep/FirstAdminStep.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-010-FE-04
 * @story US-TNT01-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-PLT-43-create-a-tenant.html  (states: main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created)
 */

/**
 * Class RTM: ST-TNT01-010-FE-04 | US-TNT01-010 | none | criteria none of its own (platform controls apply)
 * @class FirstAdminStep
 * In plain words: Step 3 of the wizard: first administrator.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function FirstAdminStep(): unknown {

  /**
   * @story US-TNT01-010  @contract none  @subtask ST-TNT01-010-FE-04
   * In plain words: step 3 of the wizard: first administrator
   * @dependencies none
   */
  function render(): void {
    // TODO: Draw the administrator name and work e-mail; the e-mail is shown only here and on the
    //       review.
  }
}
