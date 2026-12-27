/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/errors/upload-expired.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-10
 * @story US-CNT01-005
 * @contract none (internal)
 * @slice 5  @action new  @kind exception
 */

/**
 * Class RTM: ST-CNT01-005-BE-10 | US-CNT01-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class UploadExpiredException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UploadExpiredException {
  // TODO: LLD says: (409)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
