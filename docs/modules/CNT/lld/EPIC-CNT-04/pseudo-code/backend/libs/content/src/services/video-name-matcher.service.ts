/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-name-matcher.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-005-BE-02
 * @story US-CNT04-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT04-005-BE-02 | US-CNT04-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class VideoNameMatcher
 * In plain words: Matches a file name to an answer code and language.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VideoNameMatcher {

  /**
   * @story US-CNT04-005  @contract none (internal)  @subtask ST-CNT04-005-BE-02
   * In plain words: reads code and language from the name
   * @dependencies none
   */
  match(): void {
    // TODO: Parse the file name with a fixed pattern (point P-7, to confirm); never use the name as a
    //       path; no match gives link later.
  }
}
