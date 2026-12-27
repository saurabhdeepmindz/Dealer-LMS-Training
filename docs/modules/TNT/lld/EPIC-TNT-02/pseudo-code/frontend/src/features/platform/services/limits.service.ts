/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/services/limits.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-012-FE-06
 * @story US-TNT02-012
 * @contract none
 * @slice 12  @action new  @kind api
 * @hf HF-PLT-46-limits-and-usage-all-tenants.html  (states: main, over-100-percent, no-limit-set, loading, limits-drawer)
 */

/**
 * Class RTM: ST-TNT02-012-FE-06 | US-TNT02-012 | none | criteria none of its own (platform controls apply)
 * @class LimitsApi
 * In plain words: The calls of the limits and usage page (phase 2).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LimitsApi {

  /**
   * @story US-TNT02-012  @contract none  @subtask ST-TNT02-012-FE-06
   * In plain words: calls API-PLT-10
   * @dependencies none
   */
  list(): void {
    // TODO: GET usage against limits with page, search and month through the shared api client.
  }

  /**
   * @story US-TNT02-012  @contract none  @subtask ST-TNT02-012-FE-06
   * In plain words: calls API-PLT-11
   * @dependencies none
   */
  setLimits(): void {
    // TODO: PUT the limits of one tenant with the version and an Idempotency-Key.
  }
}
