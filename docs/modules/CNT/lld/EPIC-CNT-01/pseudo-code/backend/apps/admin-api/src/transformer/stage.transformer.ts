/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/transformer/stage.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-001-BE-11
 * @story US-CNT01-001
 * @contract API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04
 * @slice 1  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CNT01-001-BE-11 | US-CNT01-001 | API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04 | criteria none of its own (platform controls apply)
 * @class StageTransformer
 * In plain words: Builds the answer of API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageTransformer {

  /**
   * @story US-CNT01-001  @contract API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04  @subtask ST-CNT01-001-BE-11
   * In plain words: return only what the contract answers: 200 {data:{stages:[{stageId, name, position, lessons:[{lessonId, title, languages:[en, hi], status, position}]}]}}; stages in order, lessons in the ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toTree(): void {
    // TODO: Return only what the contract answers: 200 {data:{stages:[{stageId, name, position,
    //       lessons:[{lessonId, title, languages:[en, hi], status, position}]}]}}; stages in order, lessons
    //       in the order customers see them
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }

  /**
   * @story US-CNT01-001  @contract API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04  @subtask ST-CNT01-001-BE-11
   * In plain words: return only what the contract answers: 200 {data:{stages:[{stageId, name, position, lessons:[{lessonId, title, languages:[en, hi], status, position}]}]}}; stages in order, lessons in the ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toItem(): void {
    // TODO: Return only what the contract answers: 200 {data:{stages:[{stageId, name, position,
    //       lessons:[{lessonId, title, languages:[en, hi], status, position}]}]}}; stages in order, lessons
    //       in the order customers see them
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
