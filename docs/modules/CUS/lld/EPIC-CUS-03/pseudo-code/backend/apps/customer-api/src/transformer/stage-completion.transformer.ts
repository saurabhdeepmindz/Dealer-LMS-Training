/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/stage-completion.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-006-BE-03
 * @story US-CUS03-006
 * @contract API-PRG-06
 * @slice 6  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS03-006-BE-03 | US-CUS03-006 | API-PRG-06 | criteria none of its own (platform controls apply)
 * @class StageCompletionTransformer
 * In plain words: Builds the answer of API-PRG-06 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageCompletionTransformer {

  /**
   * @story US-CUS03-006  @contract API-PRG-06  @subtask ST-CUS03-006-BE-03
   * In plain words: return only what the contract answers: 200 {data:{stageId, order, tipsSeen, tipsTotal, stages:[{stageId, name, state}], next:{kind: stage | assessment | result | certificate, stageId, ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 200 {data:{stageId, order, tipsSeen, tipsTotal,
    //       stages:[{stageId, name, state}], next:{kind: stage | assessment | result | certificate, stageId,
    //       label}}} (suggested shape)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
