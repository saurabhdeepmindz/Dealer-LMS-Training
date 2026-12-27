/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-answer.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-05
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind model
 */

/**
 * Class RTM: ST-CUS06-007-BE-05 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02
 * @class QuizAnswerModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuizAnswerModel {
  // TODO: LLD says: (model, extends BaseModel)
  // TODO: Describe the record of this class; extend BaseModel so that every read goes through
  //       forTenant.
}
