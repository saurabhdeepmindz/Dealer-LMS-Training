/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/ports/video-probe.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-002-BE-02
 * @story US-CNT04-002
 * @contract none (internal)
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-CNT04-002-BE-02 | US-CNT04-002 | none (internal) | criteria none of its own (platform controls apply)
 * @class VideoProbePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by FfprobeAdapter (platform request, point P-3); only AnswerVideoService.register and VideoPreparationService call it.
 * @dependencies FfprobeAdapter (ST-CNT04-002-BE-04); AnswerVideoService.register (ST-CNT04-002-BE-01); VideoPreparationService (ST-CNT04-006-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface VideoProbePort {

  /**
   * @story US-CNT04-002  @contract none (internal)  @subtask ST-CNT04-002-BE-02
   * In plain words: contract of probe: input, answer and refusals as in the register of LLD section 3 (Implemented by FfprobeAdapter (platform request, point P-3); only AnswerVideoService.register and ...
   * @dependencies FfprobeAdapter (ST-CNT04-002-BE-04); AnswerVideoService.register (ST-CNT04-002-BE-01); VideoPreparationService (ST-CNT04-006-BE-01)
   */
  // TODO: Contract of probe: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by FfprobeAdapter (platform request, point P-3); only AnswerVideoService.register and
  //       VideoPreparationService call it.).
  probe(): unknown;
}
