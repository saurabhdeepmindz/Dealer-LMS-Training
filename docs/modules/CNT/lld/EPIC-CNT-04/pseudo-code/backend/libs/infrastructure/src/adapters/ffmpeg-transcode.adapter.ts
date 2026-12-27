/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/infrastructure/src/adapters/ffmpeg-transcode.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-006-BE-04
 * @story US-CNT04-006
 * @contract none (internal)
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT04-006-BE-04 | US-CNT04-006 | none (internal) | criteria none of its own (platform controls apply)
 * @class FfmpegTranscodeAdapter
 * In plain words: Does one job of the story: platform prepares each uploaded video for a weak network (phase 1). In short: point P-3. SafeCommand.run with a fixed argument list, a time limit and a size limit for the output; the input and output are paths of the work place, never from user text.
 * @dependencies SafeCommand.run (LLD-EPIC-PLT-01, ST-PLT01-002-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FfmpegTranscodeAdapter {

  /**
   * @story US-CNT04-006  @contract none (internal)  @subtask ST-CNT04-006-BE-04
   * In plain words: point P-3. SafeCommand.run with a fixed argument list, a time limit and a size limit for the output; the input and output are paths of the work place, never from user text.
   * @dependencies SafeCommand.run (LLD-EPIC-PLT-01, ST-PLT01-002-BE-06)
   */
  makeSmall(): void {
    // TODO: Point P-3. SafeCommand.run with a fixed argument list, a time limit and a size limit for
    //       the output; the input and output are paths of the work place, never from user text.
  }
}
