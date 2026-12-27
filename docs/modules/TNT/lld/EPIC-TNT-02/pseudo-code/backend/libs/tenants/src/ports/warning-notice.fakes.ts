/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/ports/warning-notice.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-010-BE-03
 * @story US-TNT02-010
 * @contract none
 * @slice 10  @action new  @kind fake
 */

/**
 * Class RTM: ST-TNT02-010-BE-03 | US-TNT02-010 | none | criteria none of its own (platform controls apply)
 * @class InMemoryWarningNotice
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryWarningNotice {

  /**
   * @story US-TNT02-010  @contract none  @subtask ST-TNT02-010-BE-03
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  send(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
