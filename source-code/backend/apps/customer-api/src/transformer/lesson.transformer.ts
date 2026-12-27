/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/lesson.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-003-BE-04
 * @story US-CUS03-003
 * @contract API-PRG-03
 * @slice 3  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS03-003-BE-04 | US-CUS03-003 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class LessonTransformer
 * In plain words: Builds the answer of API-PRG-03 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonTransformer {

  /**
   * @story US-CUS03-003  @contract API-PRG-03  @subtask ST-CUS03-003-BE-04
   * In plain words: return only what the contract answers: 200 {data:{lessonId, stageId, name, tipCount, tips:[{index, heading, text, pictureAddress, pictureAlt, aiGenerated, clipAddress, usedLanguage, ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 200 {data:{lessonId, stageId, name, tipCount,
    //       tips:[{index, heading, text, pictureAddress, pictureAlt, aiGenerated, clipAddress, usedLanguage,
    //       state}], vehicle:{modelId, points:[{id, x, y, note}], general}}} (suggested shape); picture and
    //       clip addresses are signed and time-limited; a missing clip answers with text for reading aloud
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
