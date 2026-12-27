/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/ports/video-flag-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-001-BE-05
 * @story US-CNT03-001
 * @contract none (internal)
 * @slice 1  @action new  @kind port
 */

/**
 * Class RTM: ST-CNT03-001-BE-05 | US-CNT03-001 | none (internal) | criteria none of its own (platform controls apply)
 * @class VideoFlagReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the answer-video epic (EPIC-CNT-04, AnswerVideoFlagReader); only ApprovedAnswerQuery calls it.
 * @dependencies ApprovedAnswerQuery (ST-CNT03-001-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface VideoFlagReaderPort {

  /**
   * @story US-CNT03-001  @contract none (internal)  @subtask ST-CNT03-001-BE-05
   * In plain words: contract of flagsFor: input, answer and refusals as in the register of LLD section 3 (Implemented by the answer-video epic (EPIC-CNT-04, AnswerVideoFlagReader); only ApprovedAnswerQuery ...
   * @dependencies ApprovedAnswerQuery (ST-CNT03-001-BE-07)
   */
  // TODO: Contract of flagsFor: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the answer-video epic (EPIC-CNT-04, AnswerVideoFlagReader); only
  //       ApprovedAnswerQuery calls it.).
  flagsFor(): unknown;
}
