/**
 * @file    internal-error.exception.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/internal-error.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-08
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * InternalErrorException: (500). Nothing sensitive in answers and logs, no failure detail. In plain words: Helps the platform keep this promise: Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names.
 */

import { BaseException } from '@libs/common';

/**
 * InternalErrorException: (500). Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Helps the platform keep this promise: Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names.
 * The cause is kept for the log and never reaches the body.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-08
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-08
 * @contract none
 * @ac       AC-US-PLT01-011-03
 * @dependencies BaseException
 */
export class InternalErrorException extends BaseException {
  static readonly CODE = 'INTERNAL_ERROR';
  static readonly MESSAGE = 'Something went wrong. Quote the request id to support.';

  constructor(cause?: unknown) {
    super(InternalErrorException.CODE, InternalErrorException.MESSAGE, 500, [], cause);
  }
}
