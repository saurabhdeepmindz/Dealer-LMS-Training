/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/errors/content-version-conflict.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-003-BE-08
 * @story US-CNT01-003
 * @contract none (internal)
 * @slice 3  @action new  @kind exception
 */

/**
 * Class RTM: ST-CNT01-003-BE-08 | US-CNT01-003 | none (internal) | criteria none of its own (platform controls apply)
 * @class ContentVersionConflictException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data. Others use it: Thrown when a save carries an older base version (same meaning as the settings epic's VersionConflictException, kept apart because the libraries differ).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContentVersionConflictException {
  // TODO: LLD says: (409)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
