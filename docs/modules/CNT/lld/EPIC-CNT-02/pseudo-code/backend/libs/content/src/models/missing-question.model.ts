/**
 * @lld EPIC-CNT-02 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-02/LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/models/missing-question.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT02-005-BE-04
 * @story US-CNT02-005
 * @contract none (internal)
 * @slice 5  @action new  @kind model
 */

/**
 * Class RTM: ST-CNT02-005-BE-04 | US-CNT02-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class MissingQuestionModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MissingQuestionModel {

  /**
   * @story US-CNT02-005  @contract none (internal)  @subtask ST-CNT02-005-BE-04
   * In plain words: describe the record of this class; extend BaseModel so that every read goes through forTenant.
   * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
   */
  tableName(): void {
    // TODO: Describe the record of this class; extend BaseModel so that every read goes through
    //       forTenant.
  }
}
