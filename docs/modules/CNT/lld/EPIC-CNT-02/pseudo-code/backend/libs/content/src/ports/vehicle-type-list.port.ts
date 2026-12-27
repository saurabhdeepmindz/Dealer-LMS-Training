/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/ports/vehicle-type-list.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-002-BE-04
 * @story US-CNT02-002
 * @contract none (internal)
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-CNT02-002-BE-04 | US-CNT02-002 | none (internal) | criteria none of its own (platform controls apply)
 * @class VehicleTypeListPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over VehicleModelService.types of LLD-EPIC-CNT-03 (ST-CNT03-007-BE-05); only QuestionOptionRules calls it.
 * @dependencies QuestionOptionRules (ST-CNT02-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface VehicleTypeListPort {

  /**
   * @story US-CNT02-002  @contract none (internal)  @subtask ST-CNT02-002-BE-04
   * In plain words: contract of allowed: input, answer and refusals as in the register of LLD section 3 (Implemented over VehicleModelService.types of LLD-EPIC-CNT-03 (ST-CNT03-007-BE-05); only ...
   * @dependencies QuestionOptionRules (ST-CNT02-002-BE-02)
   */
  // TODO: Contract of allowed: input, answer and refusals as in the register of LLD section 3
  //       (Implemented over VehicleModelService.types of LLD-EPIC-CNT-03 (ST-CNT03-007-BE-05); only
  //       QuestionOptionRules calls it.).
  allowed(): unknown;
}
