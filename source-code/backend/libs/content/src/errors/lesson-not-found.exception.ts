/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/errors/lesson-not-found.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-13
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS03-003-BE-13 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class LessonNotFoundException
 * In plain words: A named refusal (404). It uses the fixed code and message of every missing item, so a lesson that does not exist, one of another tenant and one that is not published look the same; the platform error filter turns it into the standard error body, the message holds no personal data and the reason is kept for the log only.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonNotFoundException extends BaseException {
  static readonly CODE = 'NOT_FOUND';
  static readonly MESSAGE = 'The item was not found.';

  constructor(reason?: unknown) {
    super(LessonNotFoundException.CODE, LessonNotFoundException.MESSAGE, 404, [], reason);
  }
}
