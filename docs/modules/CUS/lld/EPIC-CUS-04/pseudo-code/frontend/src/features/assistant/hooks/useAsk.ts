/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/hooks/useAsk.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-012-FE-03
 * @story US-CUS04-012
 * @contract API-AST-03, API-AST-04
 * @slice 12  @action new  @kind hook
 * @hf HF-CUS-10-avatar-conversation-window.html  (states: listening, microphone-blocked, typed-question-too-long, another-language-or-unreadable, voice-time-almost-over)
 */

/**
 * Class RTM: ST-CUS04-012-FE-03 | US-CUS04-012 | API-AST-03, API-AST-04 | criteria none of its own (platform controls apply)
 * @class useAsk
 * In plain words: Sends a typed or spoken question.
 * @dependencies AskClient.askText (ST-CUS04-012-FE-05); WindowStateMachine (ST-CUS04-010-FE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useAsk(): unknown {

  /**
   * @story US-CUS04-012  @contract API-AST-03, API-AST-04  @subtask ST-CUS04-012-FE-03
   * In plain words: sends one question
   * @dependencies AskClient.askText (ST-CUS04-012-FE-05); WindowStateMachine (ST-CUS04-010-FE-08)
   */
  function useAsk(): void {
    // TODO: 1 Use AskClient.askText or askSpeech with one Idempotency-Key for the action; keep the key
    //       until the answer arrives.
    // TODO: 2 Disable sending until the answer arrives so that a double tap sends once; move
    //       WindowStateMachine to thinking, then to the answer or refusal.
  }
}
