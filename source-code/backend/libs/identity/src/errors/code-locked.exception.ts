/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-locked.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-005-BE-10
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * CodeLockedException: standard refusal 423 with code CODE_LOCKED. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: Too many wrong codes. Try again later.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-005-BE-10
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-10
 * @contract none
 * @dependencies none (framework only)
 */
export class CodeLockedException extends BaseException {
  static readonly CODE = 'CODE_LOCKED';
  static readonly MESSAGE = 'Too many wrong codes. Try again later.';
  readonly lockedUntil: string;

  constructor(lockedUntil: string, cause?: unknown) {
    super(CodeLockedException.CODE, CodeLockedException.MESSAGE, 423, [{ field: 'lockedUntil', message: String(lockedUntil) }], cause);
    this.lockedUntil = lockedUntil;
  }
}
