/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/services/assistant-window.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-008-FE-04
 * @story US-CUS04-008
 * @contract API-AST-01
 * @slice 8  @action new  @kind api
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html  (states: ask-button, ask-button, ask-button, ask-button, hidden-states)
 */

/**
 * Class RTM: ST-CUS04-008-FE-04 | US-CUS04-008 | API-AST-01 | criteria none of its own (platform controls apply)
 * @class AssistantWindowClient
 * In plain words: Client of API-AST-01.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssistantWindowClient {

  /**
   * @story US-CUS04-008  @contract API-AST-01  @subtask ST-CUS04-008-FE-04
   * In plain words: opens the window
   * @dependencies none
   */
  openWindow(): void {
    // TODO: 1 POST through ApiClient with the language and one Idempotency-Key per action; return
    //       name, picture, label, welcome, suggested questions and limits.
    // TODO: 2 Map a 401 to the session-ended handler of EPIC-CUS-02; map the standard error body to an
    //       ApiError.
  }
}
