/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/tenant-settings/services/usage.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-013-FE-06
 * @story US-TNT02-013
 * @contract none
 * @slice 13  @action new  @kind api
 * @hf HF-TEN-38-usage-and-limits.html  (states: main, limit-reached, no-usage-yet, request-change)
 */

/**
 * Class RTM: ST-TNT02-013-FE-06 | US-TNT02-013 | none | criteria none of its own (platform controls apply)
 * @class UsageApi
 * In plain words: The calls of the tenant usage page (phase 2).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UsageApi {

  /**
   * @story US-TNT02-013  @contract none  @subtask ST-TNT02-013-FE-06
   * In plain words: calls API-RES-06
   * @dependencies none
   */
  read(): void {
    // TODO: GET own usage for this month or last month; no tenant id is sent.
  }

  /**
   * @story US-TNT02-013  @contract none  @subtask ST-TNT02-013-FE-06
   * In plain words: calls API-SET-09
   * @dependencies none
   */
  requestChange(): void {
    // TODO: POST the change request with an Idempotency-Key.
  }
}
