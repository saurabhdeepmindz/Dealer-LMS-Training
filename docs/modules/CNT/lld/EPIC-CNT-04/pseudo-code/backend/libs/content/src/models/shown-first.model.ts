/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/models/shown-first.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-004-BE-01
 * @story US-CNT04-004
 * @contract none (internal)
 * @slice 4  @action new  @kind model
 */

/**
 * Class RTM: ST-CNT04-004-BE-01 | US-CNT04-004 | none (internal) | criteria AC-SEC-CNT04-48-02
 * @class ShownFirstModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShownFirstModel {

  /**
   * @story US-CNT04-004  @contract none (internal)  @subtask ST-CNT04-004-BE-01
   * In plain words: describe the record of this class; extend BaseModel so that every read goes through forTenant.
   * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
   */
  tableName(): void {
    // TODO: Describe the record of this class; extend BaseModel so that every read goes through
    //       forTenant.
  }
}
