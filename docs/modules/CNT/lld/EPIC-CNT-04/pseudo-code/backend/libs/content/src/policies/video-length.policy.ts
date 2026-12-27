/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/policies/video-length.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-002-BE-05
 * @story US-CNT04-002
 * @contract none (internal)
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT04-002-BE-05 | US-CNT04-002 | none (internal) | criteria none of its own (platform controls apply)
 * @class VideoLengthPolicy
 * In plain words: Checks the length of a video.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VideoLengthPolicy {

  /**
   * @story US-CNT04-002  @contract none (internal)  @subtask ST-CNT04-002-BE-05
   * In plain words: checks the length
   * @dependencies none
   */
  assertWithin(): void {
    // TODO: Refuse a video longer than the limit or with no readable length (limit value suggested).
  }
}
