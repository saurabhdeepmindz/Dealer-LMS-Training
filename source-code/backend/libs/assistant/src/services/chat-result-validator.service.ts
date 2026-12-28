/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/chat-result-validator.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-015-BE-02
 * @story US-CUS04-015
 * @contract none
 * @slice 15  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS04-015-BE-02 | US-CUS04-015 | none | criteria none of its own (platform controls apply)
 * @class ChatResultValidator
 * @owasp A04 AC-SEC-CUS-10-08
 * Control (A04): An incomplete chat answer shows nothing and returns the try-again message [Reuse FailClosedRunner (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform passes the question to the chat component and shows what it returns. In short: check that the answer has its text, video id or none, the fallback flag, the label and the record.
 * @dependencies FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ChatResultValidator {

  /**
   * @story US-CUS04-015  @contract none  @subtask ST-CUS04-015-BE-02
   * In plain words: check that the answer has its text, video id or none, the fallback flag, the label and the record.
   * @dependencies FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04)
   */
  assertComplete(): void {
    // TODO: 1 Check that the answer has its text, video id or none, the fallback flag, the label and
    //       the record.
    // TODO: 2 When a field is missing throw ChatAnswerInvalidException: nothing is shown and the
    //       tenant's try-again message is returned (fail closed through FailClosedRunner.run).
  }
}
