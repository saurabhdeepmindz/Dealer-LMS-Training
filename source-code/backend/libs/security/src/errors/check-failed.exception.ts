/**
 * @file    check-failed.exception.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/check-failed.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-007-BE-08
 * @story   US-PLT01-007
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CheckFailedException: (refusal). Limits and fail-closed checks. In plain words: Thrown by FailClosedRunner.
 */

import { BaseException } from '@libs/common';

/**
 * CheckFailedException: (refusal). Limits and fail-closed checks.
 * In plain words: Thrown by FailClosedRunner. The answer is a refusal (403) with a fixed text that does not say
 * which check failed; the cause is kept for the log and never reaches the body.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-BE-08
 * @story    US-PLT01-007
 * @subtask  ST-PLT01-007-BE-08
 * @contract none
 * @ac       AC-US-PLT01-007-02
 * @dependencies BaseException
 */
export class CheckFailedException extends BaseException {
  static readonly CODE = 'CHECK_FAILED';
  static readonly MESSAGE = 'The request could not be allowed.';

  constructor(cause?: unknown) {
    super(CheckFailedException.CODE, CheckFailedException.MESSAGE, 403, [], cause);
  }
}
