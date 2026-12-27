/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/programme-not-found.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-13
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS03-001-BE-13 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeNotFoundException
 * ProgrammeNotFoundException: standard failure 404 with the standard code NOT_FOUND and the fixed message of every missing item, so that a missing item and one that is not offered look the same.
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data and the reason is kept for the log only.
 * @dependencies none beyond the platform base (BaseException)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeNotFoundException extends BaseException {
  static readonly CODE = 'NOT_FOUND';
  static readonly MESSAGE = 'The item was not found.';

  constructor(reason?: unknown) {
    super(ProgrammeNotFoundException.CODE, ProgrammeNotFoundException.MESSAGE, 404, [], reason);
  }
}
