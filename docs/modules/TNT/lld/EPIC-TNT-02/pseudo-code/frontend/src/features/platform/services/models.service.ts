/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/services/models.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-011-FE-08
 * @story US-TNT02-011
 * @contract none
 * @slice 11  @action new  @kind api
 * @hf HF-PLT-45-models-and-avatar.html  (states: main, unsaved-changes, voice-length-out-of-range, mapping)
 */

/**
 * Class RTM: ST-TNT02-011-FE-08 | US-TNT02-011 | none | criteria none of its own (platform controls apply)
 * @class ModelsApi
 * In plain words: The calls of the models page (phase 2).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ModelsApi {

  /**
   * @story US-TNT02-011  @contract none  @subtask ST-TNT02-011-FE-08
   * In plain words: calls API-PLT-07
   * @dependencies none
   */
  catalogue(): void {
    // TODO: GET the catalogue, the default set and the tenant mappings.
  }

  /**
   * @story US-TNT02-011  @contract none  @subtask ST-TNT02-011-FE-08
   * In plain words: calls API-PLT-08
   * @dependencies none
   */
  saveDefault(): void {
    // TODO: PUT the default set with the version and an Idempotency-Key.
  }

  /**
   * @story US-TNT02-011  @contract none  @subtask ST-TNT02-011-FE-08
   * In plain words: calls API-PLT-09
   * @dependencies none
   */
  mapTenant(): void {
    // TODO: PUT the mapping of one tenant with the version and an Idempotency-Key; provider keys go in
    //       the body only.
  }
}
