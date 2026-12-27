/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/policy-lookup.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-002-BE-08
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS03-002-BE-08 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class PolicyLookupException
 * In plain words: A named refusal (403, fail closed) for a setting or stage lookup that failed. It has the code and message of the platform's failed-check refusal; the body holds no detail and the cause is kept for the log only.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PolicyLookupException extends BaseException {
  static readonly CODE = 'CHECK_FAILED';
  static readonly MESSAGE = 'The request could not be allowed.';

  constructor(cause?: unknown) {
    super(PolicyLookupException.CODE, PolicyLookupException.MESSAGE, 403, [], cause);
  }
}
