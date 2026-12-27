/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/OffboardDialog/OffboardDialog.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-011-FE-04
 * @story US-TNT01-011
 * @contract none
 * @slice 11  @action new  @kind component
 * @hf HF-PLT-44-tenant-details-and-lifecycle.html  (states: active, suspended, offboarded, suspend-dialog, offboard-dialog, offboard-dialog)
 */

/**
 * Class RTM: ST-TNT01-011-FE-04 | US-TNT01-011 | none | criteria none of its own (platform controls apply)
 * @class OffboardDialog
 * In plain words: Modal to offboard a tenant in two steps (PLT-44, phase 2).
 * @dependencies useOffboardTenant.offboard (ST-TNT01-011-FE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function OffboardDialog(): unknown {

  /**
   * @story US-TNT01-011  @contract none  @subtask ST-TNT01-011-FE-04
   * In plain words: draws the two steps
   * @dependencies none
   */
  function render(): void {
    // TODO: Step 1: warning text, the deletion date from the server (TBD-TNT01-05) and the reason
    //       field; step 2: type the short code to confirm.
  }

  /**
   * @story US-TNT01-011  @contract none  @subtask ST-TNT01-011-FE-04
   * In plain words: moves from step 1 to step 2
   * @dependencies none
   */
  function confirmStep1(): void {
    // TODO: Validate the reason with offboardSchema; when valid show step 2; nothing is sent yet.
  }

  /**
   * @story US-TNT01-011  @contract none  @subtask ST-TNT01-011-FE-04
   * In plain words: step 1 asks for the reason; step 2 asks the person to type the short code of the tenant (offboardSchema compares ignoring case); useOffboardTenant with a new Idempotency-Key; the answer ...
   * @dependencies useOffboardTenant.offboard (ST-TNT01-011-FE-06)
   */
  function confirmStep2(): void {
    // TODO: Step 1 asks for the reason; step 2 asks the person to type the short code of the tenant
    //       (offboardSchema compares ignoring case); useOffboardTenant with a new Idempotency-Key; the
    //       answer shows the deletion date. Offboarded tenants show the deletion date and no actions.
  }
}
