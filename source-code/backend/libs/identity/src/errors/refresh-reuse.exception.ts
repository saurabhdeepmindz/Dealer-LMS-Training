/**
 * @file    refresh-reuse.exception.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/errors/refresh-reuse.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-11
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RefreshReuseException: (401). Sessions: token, expiry, rotation, one way to end. In plain words: Helps the platform keep this promise: Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse.
 */

import { BaseException } from '@libs/common';

/**
 * RefreshReuseException: (401). Sessions: token, expiry, rotation, one way to end.
 * In plain words: Helps the platform keep this promise: Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-11
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-11
 * @contract none
 * @ac       AC-US-PLT01-010-03
 * @dependencies none (framework only)
 */
export class RefreshReuseException extends BaseException {
  static readonly CODE = 'REFRESH_REUSED';
  static readonly MESSAGE = 'Your session has ended. Please sign in again.';

  constructor(cause?: unknown) {
    super(RefreshReuseException.CODE, RefreshReuseException.MESSAGE, 401, [], cause);
  }
}
