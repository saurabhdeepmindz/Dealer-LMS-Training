/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/ProgrammeStep/ProgrammeStep.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-010-FE-03
 * @story US-TNT01-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-PLT-43-create-a-tenant.html  (states: main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created)
 */

/**
 * Class RTM: ST-TNT01-010-FE-03 | US-TNT01-010 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeStep
 * In plain words: Step 2 of the wizard: programme name and default models choice.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function ProgrammeStep(): unknown {

  /**
   * @story US-TNT01-010  @contract none  @subtask ST-TNT01-010-FE-03
   * In plain words: step 2 of the wizard: programme name and default models choice
   * @dependencies none
   */
  function render(): void {
    // TODO: Draw the programme name and the choice 'platform default models'; an own set is picked
    //       later (EPIC-TNT-02).
  }
}
