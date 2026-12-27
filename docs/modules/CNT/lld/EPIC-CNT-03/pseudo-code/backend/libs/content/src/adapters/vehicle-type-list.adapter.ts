/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/adapters/vehicle-type-list.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-007-BE-08
 * @story US-CNT03-007
 * @contract none (internal)
 * @slice 7  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT03-007-BE-08 | US-CNT03-007 | none (internal) | criteria none of its own (platform controls apply)
 * @class VehicleTypeListAdapter
 * In plain words: Gives the question editor the vehicle types of the tenant (suggested).
 * @dependencies VehicleModelService.types (ST-CNT03-007-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VehicleTypeListAdapter {

  /**
   * @story US-CNT03-007  @contract none (internal)  @subtask ST-CNT03-007-BE-08
   * In plain words: returns the allowed vehicle types
   * @dependencies VehicleModelService.types (ST-CNT03-007-BE-05)
   */
  allowed(): void {
    // TODO: Return VehicleModelService.types for the tenant; the editor refuses a type not in the list
    //       (suggested).
  }
}
