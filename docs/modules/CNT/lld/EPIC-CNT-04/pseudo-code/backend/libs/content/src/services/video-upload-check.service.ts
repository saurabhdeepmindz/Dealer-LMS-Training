/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-upload-check.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-005-BE-01
 * @story US-CNT04-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT04-005-BE-01 | US-CNT04-005 | none (internal) | criteria AC-SEC-CNT04-48-03
 * @class VideoUploadCheck
 * @owasp A03 AC-SEC-CNT04-48-03
 * Control (A03): A file that is not a video by content, too large, unsafe name or damaged is refused on upload and in a bulk check [Reuse FileChecker.check (LLD-EPIC-PLT-01) through ContentFileService.completeUpload (LLD-EPIC-CNT-01)]
 * In plain words: Does one job of the story: platform checks many video files before anything is saved (phase 1). In short: for each file id StoredFileLinkChecker.assertOwnedAccepted: each file was taken through API-FIL-01 and 02, so its type was read by content, size and name were checked and a damaged or ...
 * @dependencies StoredFileLinkChecker.assertOwnedAccepted (other epic or framework); VideoNameMatcher.match (ST-CNT04-005-BE-02); VideoBatchReport.build (ST-CNT04-005-BE-03); AnswerVideoService.register (ST-CNT04-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VideoUploadCheck {

  /**
   * @story US-CNT04-005  @contract none (internal)  @subtask ST-CNT04-005-BE-01
   * In plain words: for each file id StoredFileLinkChecker.assertOwnedAccepted: each file was taken through API-FIL-01 and 02, so its type was read by content, size and name were checked and a damaged or ...
   * @dependencies StoredFileLinkChecker.assertOwnedAccepted (other epic or framework); VideoNameMatcher.match (ST-CNT04-005-BE-02); VideoBatchReport.build (ST-CNT04-005-BE-03)
   */
  check(): void {
    // TODO: 1 For each file id StoredFileLinkChecker.assertOwnedAccepted: each file was taken through
    //       API-FIL-01 and 02, so its type was read by content, size and name were checked and a damaged or
    //       unsafe file was refused there (one bad file does not stop the others).
    // TODO: 2 VideoNameMatcher.match reads the answer code and language from the name (P-7).
    // TODO: 3 VideoBatchReport.build lists ready, link later and refused with the reason.
    // TODO: 4 Nothing is saved.
  }

  /**
   * @story US-CNT04-005  @contract none (internal)  @subtask ST-CNT04-005-BE-01
   * In plain words: on confirmation call AnswerVideoService.register for each file in the ready list; each is its own transaction so that one failure leaves the others saved as drafts; files marked link ...
   * @dependencies AnswerVideoService.register (ST-CNT04-002-BE-01)
   */
  saveAccepted(): void {
    // TODO: On confirmation call AnswerVideoService.register for each file in the ready list; each is
    //       its own transaction so that one failure leaves the others saved as drafts; files marked link
    //       later are saved with no answer only when the owner allows (point P-6).
  }
}
