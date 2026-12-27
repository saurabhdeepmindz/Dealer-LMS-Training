/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/ports/video-transcode.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-006-BE-03
 * @story US-CNT04-006
 * @contract none (internal)
 * @slice 6  @action new  @kind fake
 */

/**
 * Class RTM: ST-CNT04-006-BE-03 | US-CNT04-006 | none (internal) | criteria none of its own (platform controls apply)
 * @class InMemoryTranscoder
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTranscoder {

  /**
   * @story US-CNT04-006  @contract none (internal)  @subtask ST-CNT04-006-BE-03
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  makeSmall(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
