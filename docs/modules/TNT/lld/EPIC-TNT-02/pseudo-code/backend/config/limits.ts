/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/config/limits.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-003-BE-08
 * @story US-TNT02-003
 * @contract none
 * @slice 3  @action new  @kind config
 */

/**
 * Class RTM: ST-TNT02-003-BE-08 | US-TNT02-003 | none | criteria none of its own (platform controls apply)
 * @class LimitsConfig
 * In plain words: Typed settings read from one place; the numbers are never written inside the code. Others use it: Warning percent, default limits for a new tenant, voice length range and default.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LimitsConfig {
  // TODO: Per the LLD slice 3: values
}
