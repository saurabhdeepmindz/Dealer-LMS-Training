/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/ports/usage-export.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-006-BE-07
 * @story US-TNT02-006
 * @contract none
 * @slice 6  @action new  @kind fake
 */

/**
 * Class RTM: ST-TNT02-006-BE-07 | US-TNT02-006 | none | criteria none of its own (platform controls apply)
 * @class InMemoryUsageExport
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryUsageExport {

  /**
   * @story US-TNT02-006  @contract none  @subtask ST-TNT02-006-BE-07
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  start(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
