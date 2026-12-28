/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/attempt-submitted.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-12
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS06-005-BE-12 | US-CUS06-005 | none | criteria AC-SEC-CUS-13-03
 * @class AttemptSubmittedException
 * In plain words: A named refusal (409) for a second submit of an attempt that is already submitted. The platform error filter turns it into the standard error body; the message holds no personal data and no number.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptSubmittedException extends BaseException {
  static readonly CODE = 'ATTEMPT_SUBMITTED';
  static readonly MESSAGE = 'This quiz was already submitted.';

  /** The reason (for the log only) is kept as the cause; the body never holds it. */
  constructor(reason?: unknown) {
    super(AttemptSubmittedException.CODE, AttemptSubmittedException.MESSAGE, 409, [], reason);
  }
}
