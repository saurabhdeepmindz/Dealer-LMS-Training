/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/vehicle-model-catalogue.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-005-BE-05
 * @story US-CUS03-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-005-BE-05 | US-CUS03-005 | none | criteria none of its own (platform controls apply)
 * @class VehicleModelCatalogue
 * @owasp A03 AC-SEC-CUS-07-01
 * Control (A03): A model id not in the tenant's list is refused and nothing is saved [Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform lists the vehicle models and gives general tips for a model not covered. In short: look the model up in the tenant's published list through VehicleModelSourcePort.find; an identifier not in the list is refused with ValidationFailedException (422) and nothing is saved.
 * @dependencies VehicleModelSourcePort (ST-CUS03-005-BE-06); VehicleModelSourcePort.find (ST-CUS03-005-BE-06); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VehicleModelCatalogue {

  /**
   * @story US-CUS03-005  @contract none  @subtask ST-CUS03-005-BE-05
   * In plain words: lists the vehicle models of the tenant
   * @dependencies VehicleModelSourcePort (ST-CUS03-005-BE-06)
   */
  list(): void {
    // TODO: 1 Read the models through VehicleModelSourcePort for the tenant (EPIC-CNT-03), covered
    //       models first.
    // TODO: 2 Apply the page size and search the controller passed; return id, name and covered flag
    //       only.
  }

  /**
   * @story US-CUS03-005  @contract none  @subtask ST-CUS03-005-BE-05
   * In plain words: look the model up in the tenant's published list through VehicleModelSourcePort.find; an identifier not in the list is refused with ValidationFailedException (422) and nothing is saved.
   * @dependencies VehicleModelSourcePort.find (ST-CUS03-005-BE-06); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  resolve(): void {
    // TODO: 1 Look the model up in the tenant's published list through VehicleModelSourcePort.find; an
    //       identifier not in the list is refused with ValidationFailedException (422) and nothing is saved.
    // TODO: 2 A customer with no model, or a model that is not covered, gets ModelNotCoveredException,
    //       which the lesson open turns into general tips (always available).
  }
}
