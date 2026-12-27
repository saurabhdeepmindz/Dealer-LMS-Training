/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/ReviewStep/ReviewStep.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-010-FE-05
 * @story US-TNT01-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-PLT-43-create-a-tenant.html  (states: main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created)
 */

/**
 * Class RTM: ST-TNT01-010-FE-05 | US-TNT01-010 | none | criteria none of its own (platform controls apply)
 * @class ReviewStep
 * In plain words: Step 4 of the wizard: review and create.
 * @dependencies OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function ReviewStep(): unknown {

  /**
   * @story US-TNT01-010  @contract none  @subtask ST-TNT01-010-FE-05
   * In plain words: step 4 of the wizard: review and create
   * @dependencies OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
   */
  function render(): void {
    // TODO: Show all entered values as text through OutputEncoder with a Create button; the button is
    //       disabled while sending.
  }
}
