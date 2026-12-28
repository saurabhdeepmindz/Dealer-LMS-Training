/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/ask-speech.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-004-BE-04
 * @story US-CUS04-004
 * @contract API-AST-04
 * @slice 4  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS04-004-BE-04 | US-CUS04-004 | API-AST-04 | criteria none of its own (platform controls apply)
 * @class AskSpeechTransformer
 * In plain words: Builds the answer of API-AST-04 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AskSpeechTransformer {

  /**
   * @story US-CUS04-004  @contract API-AST-04  @subtask ST-CUS04-004-BE-04
   * In plain words: return only what the contract answers: 200 {data:{kind, text, label, videoAddress, messageKey}} as API-AST-03, with text carrying the answer; the text of the customer's question is ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 200 {data:{kind, text, label, videoAddress,
    //       messageKey}} as API-AST-03, with text carrying the answer; the text of the customer's question
    //       is returned as question so the screen can show it in the transcript before the answer
    //       (suggested)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
