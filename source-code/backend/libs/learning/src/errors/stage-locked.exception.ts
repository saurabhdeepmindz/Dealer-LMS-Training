/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/stage-locked.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-002-BE-07
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS03-002-BE-07 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class StageLockedException
 * In plain words: A named refusal (403). It uses the same code and message as every other refusal of access, so the answer never tells a locked stage from one that does not exist; the platform error filter turns it into the standard error body, the message holds no personal data and the reason is kept for the log only.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageLockedException extends BaseException {
  static readonly CODE = 'ACCESS_DENIED';
  static readonly MESSAGE = 'You do not have access to this.';

  constructor(reason?: unknown) {
    super(StageLockedException.CODE, StageLockedException.MESSAGE, 403, [], reason);
  }
}
