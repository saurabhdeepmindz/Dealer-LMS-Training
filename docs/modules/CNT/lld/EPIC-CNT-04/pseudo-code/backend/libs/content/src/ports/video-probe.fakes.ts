/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/ports/video-probe.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-002-BE-03
 * @story US-CNT04-002
 * @contract none (internal)
 * @slice 2  @action new  @kind fake
 */

/**
 * Class RTM: ST-CNT04-002-BE-03 | US-CNT04-002 | none (internal) | criteria none of its own (platform controls apply)
 * @class InMemoryVideoProbe
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryVideoProbe {

  /**
   * @story US-CNT04-002  @contract none (internal)  @subtask ST-CNT04-002-BE-03
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  probe(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CNT04-002  @contract none (internal)  @subtask ST-CNT04-002-BE-03
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
