/**
 * @file    account-locked.exception.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/errors/account-locked.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-12
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AccountLockedException: (423). Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Thrown by the sign-in service when isLocked.
 */

import { BaseException } from '@libs/common';

/**
 * AccountLockedException: (423). Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Thrown by the sign-in service when isLocked.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-12
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-12
 * @contract none
 * @ac       AC-US-PLT01-009-01
 * @dependencies none (framework only)
 */
export class AccountLockedException extends BaseException {
  static readonly CODE = 'ACCOUNT_LOCKED';
  static readonly MESSAGE = 'The account is locked. Try again later or ask an administrator to unlock it.';

  constructor(cause?: unknown) {
    super(AccountLockedException.CODE, AccountLockedException.MESSAGE, 423, [], cause);
  }
}
