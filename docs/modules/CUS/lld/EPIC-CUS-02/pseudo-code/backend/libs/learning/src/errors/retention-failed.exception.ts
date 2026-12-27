/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/errors/retention-failed.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-006-BE-03
 * @story US-CUS02-006
 * @contract none
 * @slice 6  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS02-006-BE-03 | US-CUS02-006 | none | criteria none of its own (platform controls apply)
 * @class RetentionFailedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RetentionFailedException {
  // TODO: LLD says: (job failure, logged)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
