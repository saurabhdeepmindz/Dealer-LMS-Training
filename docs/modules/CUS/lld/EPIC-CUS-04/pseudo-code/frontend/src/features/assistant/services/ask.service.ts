/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/services/ask.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-012-FE-05
 * @story US-CUS04-012
 * @contract API-AST-03, API-AST-04
 * @slice 12  @action new  @kind api
 * @hf HF-CUS-10-avatar-conversation-window.html  (states: listening, microphone-blocked, typed-question-too-long, another-language-or-unreadable, voice-time-almost-over)
 */

/**
 * Class RTM: ST-CUS04-012-FE-05 | US-CUS04-012 | API-AST-03, API-AST-04 | criteria none of its own (platform controls apply)
 * @class AskClient
 * In plain words: Client of one contract; it calls the shared client and maps the answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AskClient {

  /**
   * @story US-CUS04-012  @contract API-AST-03, API-AST-04  @subtask ST-CUS04-012-FE-05
   * In plain words: sends a typed question
   * @dependencies none
   */
  askText(): void {
    // TODO: POST through ApiClient to API-AST-03 with the text, the language and one Idempotency-Key
    //       per action; map 422, 429 and 503 to the avatar's message.
  }

  /**
   * @story US-CUS04-012  @contract API-AST-03, API-AST-04  @subtask ST-CUS04-012-FE-05
   * In plain words: sends a spoken question
   * @dependencies none
   */
  askSpeech(): void {
    // TODO: POST the clip once through ApiClient to API-AST-04 with the language and one
    //       Idempotency-Key; map 413, 422, 429 and 503 to the avatar's message.
  }
}
