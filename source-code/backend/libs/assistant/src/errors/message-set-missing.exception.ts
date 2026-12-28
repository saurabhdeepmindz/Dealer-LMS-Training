/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/message-set-missing.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-006-BE-08
 * @story US-CUS04-006
 * @contract none
 * @slice 6  @action new  @kind exception
 */

import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS04-006-BE-08 | US-CUS04-006 | none | criteria none of its own (platform controls apply)
 * @class MessageSetMissingException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MessageSetMissingException extends BaseException {
  static readonly CODE = 'MESSAGE_SET_MISSING';
  static readonly MESSAGE = 'The messages are not set up yet.';

  /** The reason (for the log only) is kept as the cause; the body never holds it. */
  constructor(reason?: unknown) {
    super(MessageSetMissingException.CODE, MessageSetMissingException.MESSAGE, 404, [], reason);
  }
}
