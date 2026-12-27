/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/ports/video-flag-reader.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-001-BE-06
 * @story US-CNT03-001
 * @contract none (internal)
 * @slice 1  @action new  @kind fake
 */

/**
 * Class RTM: ST-CNT03-001-BE-06 | US-CNT03-001 | none (internal) | criteria none of its own (platform controls apply)
 * @class InMemoryVideoFlags
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryVideoFlags {

  /**
   * @story US-CNT03-001  @contract none (internal)  @subtask ST-CNT03-001-BE-06
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  flagsFor(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CNT03-001  @contract none (internal)  @subtask ST-CNT03-001-BE-06
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
