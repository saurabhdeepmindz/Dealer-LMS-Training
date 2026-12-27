/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/ports/vehicle-type-list.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-002-BE-05
 * @story US-CNT02-002
 * @contract none (internal)
 * @slice 2  @action new  @kind fake
 */

/**
 * Class RTM: ST-CNT02-002-BE-05 | US-CNT02-002 | none (internal) | criteria none of its own (platform controls apply)
 * @class DefaultVehicleTypeList
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DefaultVehicleTypeList {

  /**
   * @story US-CNT02-002  @contract none (internal)  @subtask ST-CNT02-002-BE-05
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  allowed(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
