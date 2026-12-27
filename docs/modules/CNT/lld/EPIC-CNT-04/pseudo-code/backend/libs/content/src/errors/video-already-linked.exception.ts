/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/errors/video-already-linked.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-002-BE-07
 * @story US-CNT04-002
 * @contract none (internal)
 * @slice 2  @action new  @kind exception
 */

/**
 * Class RTM: ST-CNT04-002-BE-07 | US-CNT04-002 | none (internal) | criteria none of its own (platform controls apply)
 * @class VideoAlreadyLinkedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class VideoAlreadyLinkedException {
  // TODO: LLD says: (409)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
