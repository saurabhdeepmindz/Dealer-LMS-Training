/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-expired.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-005-BE-09
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * CodeExpiredException: standard refusal 410 with code CODE_EXPIRED. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: The code has expired. Ask for a new one.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-005-BE-09
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-09
 * @contract none
 * @dependencies none (framework only)
 */
export class CodeExpiredException extends BaseException {
  static readonly CODE = 'CODE_EXPIRED';
  static readonly MESSAGE = 'The code has expired. Ask for a new one.';

  constructor(cause?: unknown) {
    super(CodeExpiredException.CODE, CodeExpiredException.MESSAGE, 410, [], cause);
  }
}
