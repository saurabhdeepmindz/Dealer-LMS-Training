/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/errors/session-not-found.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-001-BE-06
 * @story US-CUS02-001
 * @contract API-AUTH-06
 * @slice 1  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS02-001-BE-06 | US-CUS02-001 | API-AUTH-06 | criteria none of its own (platform controls apply)
 * @class SessionNotFoundException
 * SessionNotFoundException: standard refusal 404 with code SESSION_NOT_FOUND. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data. Used when the
 * session was ended on another device (API-AUTH-06).
 * @dependencies none beyond the platform base (BaseException)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionNotFoundException extends BaseException {
  static readonly CODE = 'SESSION_NOT_FOUND';
  static readonly MESSAGE = 'The session was not found.';

  constructor(cause?: unknown) {
    super(SessionNotFoundException.CODE, SessionNotFoundException.MESSAGE, 404, [], cause);
  }
}
