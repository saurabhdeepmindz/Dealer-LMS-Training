/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/schemas/offboardSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-011-FE-07
 * @story US-TNT01-011
 * @contract none
 * @slice 11  @action new  @kind schema
 * @hf HF-PLT-44-tenant-details-and-lifecycle.html  (states: active, suspended, offboarded, suspend-dialog, offboard-dialog, offboard-dialog)
 */

/**
 * Class RTM: ST-TNT01-011-FE-07 | US-TNT01-011 | none | criteria none of its own (platform controls apply)
 * @class offboardSchema
 * In plain words: Checks the offboard form.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class offboardSchema {

  /**
   * @story US-TNT01-011  @contract none  @subtask ST-TNT01-011-FE-07
   * In plain words: checks the reason and the typed code
   * @dependencies none
   */
  parse(): void {
    // TODO: Reason required and within the length; typed short code required (compared with the real
    //       code by the server, ignoring case).
  }
}
