/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-batch-report.builder.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-005-BE-03
 * @story US-CNT04-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT04-005-BE-03 | US-CNT04-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class VideoBatchReport
 * In plain words: Builds the report of the bulk check.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VideoBatchReport {

  /**
   * @story US-CNT04-005  @contract none (internal)  @subtask ST-CNT04-005-BE-03
   * In plain words: adds one file result
   * @dependencies none
   */
  add(): void {
    // TODO: Record the file, the matched answer and language, and a status: ready, link later or
    //       refused with the reason.
  }

  /**
   * @story US-CNT04-005  @contract none (internal)  @subtask ST-CNT04-005-BE-03
   * In plain words: builds the report
   * @dependencies none
   */
  build(): void {
    // TODO: Return the three lists ready, link later and refused; save nothing.
  }
}
