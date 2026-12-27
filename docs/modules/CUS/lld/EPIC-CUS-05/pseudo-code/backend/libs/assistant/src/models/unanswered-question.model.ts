/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/models/unanswered-question.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-006-BE-02
 * @story US-CUS05-006
 * @contract none
 * @slice 6  @action new  @kind model
 */

/**
 * Class RTM: ST-CUS05-006-BE-02 | US-CUS05-006 | none | criteria none of its own (platform controls apply)
 * @class UnansweredQuestionModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UnansweredQuestionModel {
  // TODO: LLD says: (model, extends BaseModel)
  // TODO: Describe the record of this class; extend BaseModel so that every read goes through
  //       forTenant.
}
