/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/question-state.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-003-BE-06
 * @story US-CUS04-003
 * @contract none
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS04-003-BE-06 | US-CUS04-003 | none | criteria none of its own (platform controls apply)
 * @class QuestionStateStore
 * In plain words: Keeps the small per-session question state in the cache: the question in progress and the rude and outside counts. No table, no personal field, removed with the session (LLD section 5).
 * @dependencies CachePort (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05); QuestionInProgressException (ST-CUS04-003-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionStateStore {

  /**
   * @story US-CUS04-003  @contract none  @subtask ST-CUS04-003-BE-06
   * In plain words: marks one question as in progress
   * @dependencies CachePort (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05); QuestionInProgressException (ST-CUS04-003-BE-08)
   */
  begin(): void {
    // TODO: 1 Set the in-progress flag in CachePort only if it is absent (set if absent); when it is
    //       already set, throw QuestionInProgressException (409).
    // TODO: 2 The key is built from the session id and holds no question text.
  }

  /**
   * @story US-CUS04-003  @contract none  @subtask ST-CUS04-003-BE-06
   * In plain words: clears the in-progress mark
   * @dependencies none
   */
  finish(): void {
    // TODO: Delete the in-progress flag for the session, also when the answer failed (call it in a
    //       finally step).
  }

  /**
   * @story US-CUS04-003  @contract none  @subtask ST-CUS04-003-BE-06
   * In plain words: counts one question outside the guardrails
   * @dependencies none
   */
  countOutside(): void {
    // TODO: 1 Add one to the session's outside count; when it reaches the tenant limit (2 by default)
    //       return that the person-needed message is due.
    // TODO: 2 The count lives only as long as the session.
  }

  /**
   * @story US-CUS04-003  @contract none  @subtask ST-CUS04-003-BE-06
   * In plain words: counts one rude message
   * @dependencies none
   */
  countRude(): void {
    // TODO: 1 Add one to the session's rude count; when it reaches the tenant limit (3 by default)
    //       return that the person-needed message is due.
    // TODO: 2 The count lives only as long as the session.
  }
}
