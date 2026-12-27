/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/schemas/createTenantSchema.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-010-FE-08
 * @story US-TNT01-010
 * @contract none
 * @slice 10  @action new  @kind schema
 * @hf HF-PLT-43-create-a-tenant.html  (states: main, invitation-e-mail-could-not-be-sent, duplicate-short-code, created)
 */

/**
 * Class RTM: ST-TNT01-010-FE-08 | US-TNT01-010 | none | criteria none of its own (platform controls apply)
 * @class createTenantSchema
 * In plain words: Checks the create-tenant form per step.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class createTenantSchema {

  /**
   * @story US-TNT01-010  @contract none  @subtask ST-TNT01-010-FE-08
   * In plain words: checks the fields of one step
   * @dependencies none
   */
  parse(): void {
    // TODO: Company name required; short code letters only, 3 to 6; region and language from the
    //       lists; programme name required; administrator name and e-mail shape; return field errors; the
    //       server checks again.
  }
}
