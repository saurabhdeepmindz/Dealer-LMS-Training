/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/record-write.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-007-BE-02
 * @story US-CUS04-007
 * @contract none
 * @slice 7  @action new  @kind exception
 */

import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS04-007-BE-02 | US-CUS04-007 | none | criteria none of its own (platform controls apply)
 * @class RecordWriteException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RecordWriteException extends BaseException {
  static readonly CODE = 'RECORD_WRITE_FAILED';
  static readonly MESSAGE = 'A record could not be written.';

  /** The reason may hold the question: it stays as the cause and is never put in a body or an alarm. */
  constructor(reason?: unknown) {
    super(RecordWriteException.CODE, RecordWriteException.MESSAGE, 500, [], reason);
  }
}
