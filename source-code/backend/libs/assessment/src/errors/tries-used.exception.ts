/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/tries-used.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-002-BE-05
 * @story US-CUS06-002
 * @contract none
 * @slice 2  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS06-002-BE-05 | US-CUS06-002 | none | criteria AC-SEC-CUS-15-01
 * @class TriesUsedException
 * In plain words: A named refusal (409) for a new attempt when the tenant's limit of tries is reached. The platform error filter turns it into the standard error body; the message holds no personal data and no number.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TriesUsedException extends BaseException {
  static readonly CODE = 'TRIES_USED';
  static readonly MESSAGE = 'You have used all the tries for this quiz.';

  /** The reason (for the log only) is kept as the cause; the body never holds it. */
  constructor(reason?: unknown) {
    super(TriesUsedException.CODE, TriesUsedException.MESSAGE, 409, [], reason);
  }
}
