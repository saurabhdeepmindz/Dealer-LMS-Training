/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/services/reference-lookup.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-009-BE-12
 * @story US-INT02-009
 * @contract none
 * @slice 9  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-009-BE-12 | US-INT02-009 | none | criteria none of its own (platform controls apply)
 * @class ReferenceLookupAdapter
 * In plain words: Fulfils the reference lookup port on the tenant's dealer and model lists.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReferenceLookupAdapter {

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-12
   * In plain words: read the dealer by name or code for the tenant through the dealer repository; true only when found and active.
   * @dependencies none
   */
  dealerExists(): void {
    // TODO: Read the dealer by name or code for the tenant through the dealer repository; true only
    //       when found and active.
  }

  /**
   * @story US-INT02-009  @contract none  @subtask ST-INT02-009-BE-12
   * In plain words: read the model by name for the tenant through the model repository; true only when found.
   * @dependencies none
   */
  modelExists(): void {
    // TODO: Read the model by name for the tenant through the model repository; true only when found.
  }
}
