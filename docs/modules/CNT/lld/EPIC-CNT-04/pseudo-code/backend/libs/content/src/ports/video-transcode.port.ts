/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/ports/video-transcode.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-006-BE-02
 * @story US-CNT04-006
 * @contract none (internal)
 * @slice 6  @action new  @kind port
 */

/**
 * Class RTM: ST-CNT04-006-BE-02 | US-CNT04-006 | none (internal) | criteria none of its own (platform controls apply)
 * @class VideoTranscodePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by FfmpegTranscodeAdapter (platform request, point P-3); only VideoPreparationService calls it.
 * @dependencies FfmpegTranscodeAdapter (ST-CNT04-006-BE-04); VideoPreparationService (ST-CNT04-006-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface VideoTranscodePort {

  /**
   * @story US-CNT04-006  @contract none (internal)  @subtask ST-CNT04-006-BE-02
   * In plain words: contract of makeSmall: input, answer and refusals as in the register of LLD section 3 (Implemented by FfmpegTranscodeAdapter (platform request, point P-3); only VideoPreparationService ...
   * @dependencies FfmpegTranscodeAdapter (ST-CNT04-006-BE-04); VideoPreparationService (ST-CNT04-006-BE-01)
   */
  // TODO: Contract of makeSmall: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by FfmpegTranscodeAdapter (platform request, point P-3); only VideoPreparationService
  //       calls it.).
  makeSmall(): unknown;
}
