/**
 * @file    access-denied.exception.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/access-denied.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-15
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AccessDeniedException: (403 standard error). Guarded request: who may do what, and one tenant never sees another. In plain words: Thrown by the guards; an epic throws it for a record-level refusal.
 */

import { BaseException } from '@libs/common';

/**
 * AccessDeniedException: (403 standard error). Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Thrown by the guards; an epic throws it for a record-level refusal.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-15
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-15
 * @contract none
 * @ac       AC-US-PLT01-001-01
 * @dependencies none (framework only)
 */
export class AccessDeniedException extends BaseException {
  static readonly CODE = 'ACCESS_DENIED';
  static readonly MESSAGE = 'You do not have access to this.';

  constructor(cause?: unknown) {
    super(AccessDeniedException.CODE, AccessDeniedException.MESSAGE, 403, [], cause);
  }
}
