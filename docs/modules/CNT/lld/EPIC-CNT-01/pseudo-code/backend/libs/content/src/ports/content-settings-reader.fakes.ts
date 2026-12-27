/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/ports/content-settings-reader.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-003-BE-07
 * @story US-CNT01-003
 * @contract none (internal)
 * @slice 3  @action new  @kind fake
 */

/**
 * Class RTM: ST-CNT01-003-BE-07 | US-CNT01-003 | none (internal) | criteria none of its own (platform controls apply)
 * @class DefaultContentSettingsReader
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class. Others use it: Stand-in for tests of every content epic until the setting exists.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DefaultContentSettingsReader {

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-07
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  hindiRequiredBeforePublish(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
