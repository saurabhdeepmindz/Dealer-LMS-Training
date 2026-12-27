/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/hooks/useWaitingMessages.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-013-FE-06
 * @story US-CUS04-013
 * @contract API-AST-06
 * @slice 13  @action new  @kind hook
 * @hf HF-CUS-10-avatar-conversation-window.html  (states: thinking-after-about-3-seconds, answer-video-playing, language-model-answer-no-video, outside-the-guardrails-typed-or-spoken, video-cannot-be-loaded)
 */

/**
 * Class RTM: ST-CUS04-013-FE-06 | US-CUS04-013 | API-AST-06 | criteria none of its own (platform controls apply)
 * @class useWaitingMessages
 * In plain words: Shows the right waiting message while the answer is awaited.
 * @dependencies AnswerClient.getMessages (ST-CUS04-013-FE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useWaitingMessages(): unknown {

  /**
   * @story US-CUS04-013  @contract API-AST-06  @subtask ST-CUS04-013-FE-06
   * In plain words: picks the waiting message by time
   * @dependencies AnswerClient.getMessages (ST-CUS04-013-FE-07)
   */
  function useWaitingMessages(): void {
    // TODO: 1 Read the messages and times from AnswerClient.getMessages (about 3, 8, 15 and 30
    //       seconds, tenant settings).
    // TODO: 2 At each time switch the message and the state line; at the last time show the tenant's
    //       too-slow message.
  }
}
