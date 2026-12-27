/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/lesson-locked.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-15
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS03-003-BE-15 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class LessonLockedException
 * In plain words: A named refusal (403) for a lesson in a stage that is not open. It uses the same code and message as every other refusal of access (and as a locked stage), so the answer never tells a locked lesson from one that does not exist; the body holds no personal data and the reason is kept for the log only.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonLockedException extends BaseException {
  static readonly CODE = 'ACCESS_DENIED';
  static readonly MESSAGE = 'You do not have access to this.';

  constructor(reason?: unknown) {
    super(LessonLockedException.CODE, LessonLockedException.MESSAGE, 403, [], reason);
  }
}
