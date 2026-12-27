/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/policies/hotspot-rules.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-007-BE-06
 * @story US-CNT03-007
 * @contract none (internal)
 * @slice 7  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT03-007-BE-06 | US-CNT03-007 | none (internal) | criteria none of its own (platform controls apply)
 * @class HotspotRules
 * In plain words: Checks the hotspots of a vehicle model.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class HotspotRules {

  /**
   * @story US-CNT03-007  @contract none (internal)  @subtask ST-CNT03-007-BE-06
   * In plain words: checks positions, texts and count
   * @dependencies none
   */
  assertHotspots(): void {
    // TODO: 1 Each x and y is between 0 and 100 percent.
    // TODO: 2 Each hotspot has text in both languages.
    // TODO: 3 The number of hotspots is within the limit (suggested).
  }
}
