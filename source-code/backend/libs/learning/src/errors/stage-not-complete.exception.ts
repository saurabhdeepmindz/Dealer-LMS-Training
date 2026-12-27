/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/stage-not-complete.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-006-BE-08
 * @story US-CUS03-006
 * @contract none
 * @slice 6  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS03-006-BE-08 | US-CUS03-006 | none | criteria none of its own (platform controls apply)
 * @class StageNotCompleteException
 * In plain words: A named refusal (409) for a completion read of a stage the customer has not finished: no completion is returned and no next stage is opened. It has its own fixed code and message; the body names no stage, count or customer and the reason is kept for the log only.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageNotCompleteException extends BaseException {
  static readonly CODE = 'STAGE_NOT_COMPLETE';
  static readonly MESSAGE = 'This stage is not complete yet.';

  constructor(reason?: unknown) {
    super(StageNotCompleteException.CODE, StageNotCompleteException.MESSAGE, 409, [], reason);
  }
}
