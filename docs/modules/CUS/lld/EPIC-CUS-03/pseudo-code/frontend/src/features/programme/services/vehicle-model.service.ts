/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/vehicle-model.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-010-FE-07
 * @story US-CUS03-010
 * @contract API-PRG-05
 * @slice 10  @action new  @kind api
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */

/**
 * Class RTM: ST-CUS03-010-FE-07 | US-CUS03-010 | API-PRG-05 | criteria none of its own (platform controls apply)
 * @class VehicleModelClient
 * In plain words: Client of one contract; it calls the shared client and maps the answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VehicleModelClient {

  /**
   * @story US-CUS03-010  @contract API-PRG-05  @subtask ST-CUS03-010-FE-07
   * In plain words: lists the vehicle models
   * @dependencies none
   */
  listModels(): void {
    // TODO: GET API-PRG-05 with page size and search; return id, name, covered.
  }
}
