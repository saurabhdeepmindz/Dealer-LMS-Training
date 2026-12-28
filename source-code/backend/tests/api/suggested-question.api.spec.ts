/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/suggested-question.api.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-002-IN-01
 * @story US-CUS04-002
 * @contract API-AST-02
 * @slice 2  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS04-002-IN-01 | US-CUS04-002 | API-AST-02 | criteria none of its own (platform controls apply)
 * @class SuggestedQuestionApiSpec
 * In plain words: A test that walks API-AST-02 from end to end (story US-CUS04-002).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SuggestedQuestionApiSpec {

  /**
   * @story US-CUS04-002  @contract API-AST-02  @subtask ST-CUS04-002-IN-01
   * In plain words: runs the cases of the story
   * @dependencies none
   */
  run(): void {
    // TODO: 1 A page of published questions with a video; the next cursor, the total and the topics
    //       come back; the first buttons of API-AST-01 are left out.
    // TODO: 2 A page size above 100 or a search above 50 characters is refused with a 422; another
    //       tenant's questions are never listed.
    // TODO: 3 A list of 4, 100 and 400 questions comes back a page at a time.
  }
}
