/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/answer-video.api.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-005-IN-01
 * @story US-CUS04-005
 * @contract API-AST-05
 * @slice 5  @action new  @kind test
 */

/**
 * Class RTM: ST-CUS04-005-IN-01 | US-CUS04-005 | API-AST-05 | criteria none of its own (platform controls apply)
 * @class AnswerVideoApiSpec
 * In plain words: A test that walks API-AST-05 (story US-CUS04-005).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerVideoApiSpec {

  /**
   * @story US-CUS04-005  @contract API-AST-05  @subtask ST-CUS04-005-IN-01
   * In plain words: runs the cases of the story
   * @dependencies none
   */
  run(): void {
    // TODO: 1 An answer with a video gives a signed address that expires; after the expiry the video
    //       is not served.
    // TODO: 2 An answer id of another tenant gives 404 and no address; no session is refused and
    //       logged; an answer with no video is a normal case, read as text.
  }
}
