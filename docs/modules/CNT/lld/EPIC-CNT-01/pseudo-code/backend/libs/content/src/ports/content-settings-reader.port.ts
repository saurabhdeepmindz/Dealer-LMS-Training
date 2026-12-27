/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/ports/content-settings-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-003-BE-06
 * @story US-CNT01-003
 * @contract none (internal)
 * @slice 3  @action new  @kind port
 */

/**
 * Class RTM: ST-CNT01-003-BE-06 | US-CNT01-003 | none (internal) | criteria none of its own (platform controls apply)
 * @class ContentSettingsReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the tenant settings epic once it holds the setting (TBD-CNT02-01); the rule classes read it, nothing else does.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ContentSettingsReaderPort {

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-06
   * In plain words: contract of hindiRequiredBeforePublish: input, answer and refusals as in the register of LLD section 3 (Implemented by the tenant settings epic once it holds the setting (TBD-CNT02-01); ...
   * @dependencies none
   */
  // TODO: Contract of hindiRequiredBeforePublish: input, answer and refusals as in the register of LLD
  //       section 3 (Implemented by the tenant settings epic once it holds the setting (TBD-CNT02-01); the
  //       rule classes read it, nothing else does.).
  hindiRequiredBeforePublish(): unknown;
}
