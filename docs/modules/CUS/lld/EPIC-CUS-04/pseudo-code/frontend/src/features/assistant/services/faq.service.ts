/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/services/faq.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-011-FE-04
 * @story US-CUS04-011
 * @contract API-AST-02
 * @slice 11  @action new  @kind api
 * @hf HF-CUS-10-avatar-conversation-window.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: suggested-buttons, outside-questions-again-and-again, matching-under-the-box, thinking-after-about-3-seconds, grows-4-to-400)
 */

/**
 * Class RTM: ST-CUS04-011-FE-04 | US-CUS04-011 | API-AST-02 | criteria none of its own (platform controls apply)
 * @class FaqClient
 * In plain words: Client of API-AST-02.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FaqClient {

  /**
   * @story US-CUS04-011  @contract API-AST-02  @subtask ST-CUS04-011-FE-04
   * In plain words: lists questions a page at a time
   * @dependencies none
   */
  listQuestions(): void {
    // TODO: GET through ApiClient with limit (at most 100), cursor, search (at most 50 characters) and
    //       topic; return the page, the next cursor, the total and the topics.
  }
}
