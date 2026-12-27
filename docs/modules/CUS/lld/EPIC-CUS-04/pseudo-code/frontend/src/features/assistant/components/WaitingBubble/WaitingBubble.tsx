/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/WaitingBubble/WaitingBubble.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-013-FE-02
 * @story US-CUS04-013
 * @contract API-AST-06
 * @slice 13  @action new  @kind component
 * @hf HF-CUS-10-avatar-conversation-window.html  (states: thinking-after-about-3-seconds, answer-video-playing, language-model-answer-no-video, outside-the-guardrails-typed-or-spoken, video-cannot-be-loaded)
 */

/**
 * Class RTM: ST-CUS04-013-FE-02 | US-CUS04-013 | API-AST-06 | criteria none of its own (platform controls apply)
 * @class WaitingBubble
 * In plain words: The bubble with the tenant's waiting message.
 * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function WaitingBubble(): unknown {

  /**
   * @story US-CUS04-013  @contract API-AST-06  @subtask ST-CUS04-013-FE-02
   * In plain words: draws the waiting bubble
   * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
   */
  function render(): void {
    // TODO: Show the message that useWaitingMessages gives for the time passed, through
    //       OutputEncoder.render.
  }
}
