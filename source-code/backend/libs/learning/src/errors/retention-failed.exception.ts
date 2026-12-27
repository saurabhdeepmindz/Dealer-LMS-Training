/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/errors/retention-failed.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-006-BE-03
 * @story US-CUS02-006
 * @contract none
 * @slice 6  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS02-006-BE-03 | US-CUS02-006 | none | criteria none of its own (platform controls apply)
 * @class RetentionFailedException
 * RetentionFailedException: standard failure 500 with code RETENTION_FAILED. A named failure of the retention job; the fixed message holds no name, number, tenant or count.
 * In plain words: A named failure. The job logs it (masked) for the tenant whose removal failed and goes on with the next tenant; the message holds no personal data
 * and the cause is kept for the log only.
 * @dependencies none beyond the platform base (BaseException)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RetentionFailedException extends BaseException {
  static readonly CODE = 'RETENTION_FAILED';
  static readonly MESSAGE = 'The removal of old progress failed.';

  constructor(cause?: unknown) {
    super(RetentionFailedException.CODE, RetentionFailedException.MESSAGE, 500, [], cause);
  }
}
