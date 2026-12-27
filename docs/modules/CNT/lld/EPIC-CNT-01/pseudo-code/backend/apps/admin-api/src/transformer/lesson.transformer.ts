/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/transformer/lesson.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-002-BE-10
 * @story US-CNT01-002
 * @contract API-CNT-05, API-CNT-07
 * @slice 2  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CNT01-002-BE-10 | US-CNT01-002 | API-CNT-05, API-CNT-07 | criteria AC-SEC-CNT01-28-03
 * @class LessonTransformer
 * @owasp A03 AC-SEC-CNT01-28-03
 * Control (A03): Title and text with script or markup are shown as text and do not run [Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-CNT-05, API-CNT-07 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonTransformer {

  /**
   * @story US-CNT01-002  @contract API-CNT-05, API-CNT-07  @subtask ST-CNT01-002-BE-10
   * In plain words: return only what the contract answers: 200 {data:[{lessonId, stageId, title, languages, status, position, updatedAt}], meta:{nextCursor, total}}
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toListItem(): void {
    // TODO: Return only what the contract answers: 200 {data:[{lessonId, stageId, title, languages,
    //       status, position, updatedAt}], meta:{nextCursor, total}}
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }

  /**
   * @story US-CNT01-002  @contract API-CNT-05, API-CNT-07  @subtask ST-CNT01-002-BE-10
   * In plain words: return only what the contract answers: 200 {data:[{lessonId, stageId, title, languages, status, position, updatedAt}], meta:{nextCursor, total}}
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toDetail(): void {
    // TODO: Return only what the contract answers: 200 {data:[{lessonId, stageId, title, languages,
    //       status, position, updatedAt}], meta:{nextCursor, total}}
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
