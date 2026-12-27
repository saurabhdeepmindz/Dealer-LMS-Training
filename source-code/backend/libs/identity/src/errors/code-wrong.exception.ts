/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-wrong.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-005-BE-08
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * CodeWrongException: standard refusal 401 with code CODE_WRONG. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: The code is not correct.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-005-BE-08
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-08
 * @contract none
 * @dependencies none (framework only)
 */
export class CodeWrongException extends BaseException {
  static readonly CODE = 'CODE_WRONG';
  static readonly MESSAGE = 'The code is not correct.';
  readonly triesLeft: number;

  constructor(triesLeft: number, cause?: unknown) {
    super(CodeWrongException.CODE, CodeWrongException.MESSAGE, 401, [{ field: 'triesLeft', message: String(triesLeft) }], cause);
    this.triesLeft = triesLeft;
  }
}
