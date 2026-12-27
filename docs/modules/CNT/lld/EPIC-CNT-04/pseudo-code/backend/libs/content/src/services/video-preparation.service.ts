/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-preparation.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-006-BE-01
 * @story US-CNT04-006
 * @contract none (internal)
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT04-006-BE-01 | US-CNT04-006 | none (internal) | criteria none of its own (platform controls apply)
 * @class VideoPreparationService
 * In plain words: Prepares the small version of a video.
 * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); VideoProbePort.probe (ST-CNT04-002-BE-02); VideoTranscodePort.makeSmall (ST-CNT04-006-BE-02); FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.compute (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); AnswerVideoRepository.update (ST-CNT04-001-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VideoPreparationService {

  /**
   * @story US-CNT04-006  @contract none (internal)  @subtask ST-CNT04-006-BE-01
   * In plain words: read the video through FileStore.get; ChecksumGuard.verify.
   * @dependencies FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); VideoProbePort.probe (ST-CNT04-002-BE-02); VideoTranscodePort.makeSmall (ST-CNT04-006-BE-02); FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.compute (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); AnswerVideoRepository.update (ST-CNT04-001-BE-02)
   */
  prepare(): void {
    // TODO: 1 Read the video through FileStore.get; ChecksumGuard.verify.
    // TODO: 2 VideoProbePort.probe for length and format.
    // TODO: 3 VideoTranscodePort.makeSmall writes the small version to a work place.
    // TODO: 4 FileStore.put stores it; ChecksumGuard.compute for both files.
    // TODO: 5 AnswerVideoRepository.update sets the small file id, the checksums and preparation done.
    //       On a failure markFailed; the handler retries a limited number of times.
  }

  /**
   * @story US-CNT04-006  @contract none (internal)  @subtask ST-CNT04-006-BE-01
   * In plain words: marks the preparation failed
   * @dependencies none
   */
  markFailed(): void {
    // TODO: Set preparation to failed with a reason; the handler retries a limited number of times.
  }
}
