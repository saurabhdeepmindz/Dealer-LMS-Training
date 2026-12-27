/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/ports/starting-content-source.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-006-BE-05
 * @story US-CNT01-006
 * @contract none (internal)
 * @slice 6  @action new  @kind port
 */

/**
 * Class RTM: ST-CNT01-006-BE-05 | US-CNT01-006 | none (internal) | criteria none of its own (platform controls apply)
 * @class StartingContentSourcePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the template reader of the owner of the template (TBD-CNT01-03); the loader never reads a file itself.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface StartingContentSourcePort {

  /**
   * @story US-CNT01-006  @contract none (internal)  @subtask ST-CNT01-006-BE-05
   * In plain words: contract of read: input, answer and refusals as in the register of LLD section 3 (Implemented by the template reader of the owner of the template (TBD-CNT01-03); the loader never reads a ...
   * @dependencies none
   */
  // TODO: Contract of read: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the template reader of the owner of the template (TBD-CNT01-03); the loader never
  //       reads a file itself.).
  read(): unknown;
}
