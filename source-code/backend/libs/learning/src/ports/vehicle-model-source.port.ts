/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/vehicle-model-source.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-005-BE-06
 * @story US-CUS03-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS03-005-BE-06 | US-CUS03-005 | none | criteria none of its own (platform controls apply)
 * @class VehicleModelSourcePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource.
 * @dependencies InMemoryVehicleModelSource (ST-CUS03-005-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface VehicleModelSourcePort {

  /**
   * @story US-CUS03-005  @contract none  @subtask ST-CUS03-005-BE-06
   * In plain words: contract of listPublished: input, answer and refusals as in the register of LLD section 3 (Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource.).
   * @dependencies InMemoryVehicleModelSource (ST-CUS03-005-BE-07)
   */
  // TODO: Contract of listPublished: input, answer and refusals as in the register of LLD section 3
  //       (Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource.).
  listPublished(): unknown;

  /**
   * @story US-CUS03-005  @contract none  @subtask ST-CUS03-005-BE-06
   * In plain words: contract of find: input, answer and refusals as in the register of LLD section 3 (Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource.).
   * @dependencies InMemoryVehicleModelSource (ST-CUS03-005-BE-07)
   */
  // TODO: Contract of find: input, answer and refusals as in the register of LLD section 3
  //       (Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource.).
  find(): unknown;
}
