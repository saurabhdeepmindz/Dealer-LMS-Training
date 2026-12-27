/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/answer-video.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-005-BE-03
 * @story US-CUS04-005
 * @contract API-AST-05
 * @slice 5  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS04-005-BE-03 | US-CUS04-005 | API-AST-05 | criteria none of its own (platform controls apply)
 * @class AnswerVideoTransformer
 * In plain words: Builds the answer of API-AST-05 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerVideoTransformer {

  /**
   * @story US-CUS04-005  @contract API-AST-05  @subtask ST-CUS04-005-BE-03
   * In plain words: return only what the contract answers: 200 {data:{videoAddress, expiresAt, subtitlesAddress}} (suggested shape); the address is signed and short-lived
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 200 {data:{videoAddress, expiresAt,
    //       subtitlesAddress}} (suggested shape); the address is signed and short-lived
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
