/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-locked.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-005-BE-10
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS01-005-BE-10 | US-CUS01-005 | API-AUTH-03 | criteria none of its own (platform controls apply)
 * @class CodeLockedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CodeLockedException {
  // TODO: LLD says: (CODE_LOCKED with lockedUntil)
  // TODO: Carry the error code and a safe message; no name, number or code value in the message.
}
