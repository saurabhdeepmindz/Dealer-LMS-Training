/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/not-enough-questions.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-001-BE-04
 * @story US-CUS06-001
 * @contract none
 * @slice 1  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS06-001-BE-04 | US-CUS06-001 | none | criteria none of its own (platform controls apply)
 * @class NotEnoughQuestionsException
 * In plain words: A named refusal (409). The platform error filter turns it into the standard error body; the message holds no personal data and no number.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NotEnoughQuestionsException extends BaseException {
  static readonly CODE = 'NOT_ENOUGH_QUESTIONS';
  static readonly MESSAGE = 'The quiz cannot start right now. Please try again later.';

  /** The reason (for the log only) is kept as the cause; the body never holds it. */
  constructor(reason?: unknown) {
    super(NotEnoughQuestionsException.CODE, NotEnoughQuestionsException.MESSAGE, 409, [], reason);
  }
}
