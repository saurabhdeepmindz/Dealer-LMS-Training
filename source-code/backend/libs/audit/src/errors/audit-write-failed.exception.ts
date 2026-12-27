/**
 * @file    audit-write-failed.exception.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/errors/audit-write-failed.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-08
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AuditWriteFailedException: (refusal). Audit: tamper-evident entries. In plain words: Helps the platform keep this promise: Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written.
 */

import { BaseException } from '@libs/common';

/**
 * AuditWriteFailedException: (refusal). Audit: tamper-evident entries.
 * In plain words: Helps the platform keep this promise: Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-08
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-08
 * @contract none
 * @ac       AC-US-PLT01-012-02
 * @dependencies none (framework only)
 */
export class AuditWriteFailedException extends BaseException {
  static readonly CODE = 'AUDIT_WRITE_FAILED';
  static readonly MESSAGE = 'The request could not be completed.';

  constructor(cause?: unknown) {
    super(AuditWriteFailedException.CODE, AuditWriteFailedException.MESSAGE, 500, [], cause);
  }
}
