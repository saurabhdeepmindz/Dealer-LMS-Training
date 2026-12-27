/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/errors/content-not-found.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-001-BE-07
 * @story US-CNT01-001
 * @contract none (internal)
 * @slice 1  @action new  @kind exception
 */

/**
 * Class RTM: ST-CNT01-001-BE-07 | US-CNT01-001 | none (internal) | criteria none of its own (platform controls apply)
 * @class ContentNotFoundException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data. Others use it: Thrown by any content service when an id is not found for the tenant; the answer never says whether it exists elsewhere.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContentNotFoundException {
  // TODO: LLD says: (404)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
