/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/attempt-not-found.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-003-BE-06
 * @story US-CUS06-005
 * @contract none
 * @slice 3  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * Class RTM: ST-CUS06-003-BE-06 | US-CUS06-003 (built here for US-CUS06-005 and US-CUS06-006) | none | criteria AC-SEC-CUS-12-02
 * @class AttemptNotFoundException
 * In plain words: One answer (404) for an attempt that does not exist and for an attempt of another customer, so a caller cannot tell them apart. The message is fixed and holds no personal data; the reason is kept for the log only.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptNotFoundException extends BaseException {
  static readonly CODE = 'NOT_FOUND';
  static readonly MESSAGE = 'The item was not found.';

  constructor(reason?: unknown) {
    super(AttemptNotFoundException.CODE, AttemptNotFoundException.MESSAGE, 404, [], reason);
  }
}
