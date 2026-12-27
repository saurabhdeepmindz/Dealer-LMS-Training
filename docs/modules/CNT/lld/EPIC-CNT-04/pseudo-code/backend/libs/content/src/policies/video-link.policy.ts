/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/policies/video-link.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-002-BE-06
 * @story US-CNT04-002
 * @contract none (internal)
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT04-002-BE-06 | US-CNT04-002 | none (internal) | criteria none of its own (platform controls apply)
 * @class VideoLinkPolicy
 * In plain words: Checks the link of a video to an approved answer.
 * @dependencies AnswerVideoRepository.existsFor (ST-CNT04-001-BE-02); VideoAlreadyLinkedException (ST-CNT04-002-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VideoLinkPolicy {

  /**
   * @story US-CNT04-002  @contract none (internal)  @subtask ST-CNT04-002-BE-06
   * In plain words: checks one video for each answer and language
   * @dependencies AnswerVideoRepository.existsFor (ST-CNT04-001-BE-02); VideoAlreadyLinkedException (ST-CNT04-002-BE-07)
   */
  assertOneFor(): void {
    // TODO: AnswerVideoRepository.existsFor with tenant, answer and language while not removed; if one
    //       exists throw VideoAlreadyLinkedException (409).
  }

  /**
   * @story US-CNT04-002  @contract none (internal)  @subtask ST-CNT04-002-BE-06
   * In plain words: checks the answer is approved
   * @dependencies none
   */
  assertAnswerApproved(): void {
    // TODO: ApprovedAnswerReader.find (CNT-03); refuse when the answer is missing, of another tenant,
    //       or not approved.
  }
}
