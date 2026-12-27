/**
 * @file    rate-limited.exception.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/rate-limited.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-007-BE-07
 * @story   US-PLT01-007
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RateLimitedException: (429). Limits and fail-closed checks. In plain words: Thrown by the guard.
 */

import { BaseException } from '@libs/common';

/** What the answer needs to say: the rule's limit and the seconds until the window ends. */
export interface RateLimitedDetail {
  readonly limit: number;
  readonly retryAfterSeconds: number;
}

/**
 * RateLimitedException: (429). Limits and fail-closed checks.
 * In plain words: Thrown by the guard. The body is the standard body with a fixed text; the limit headers
 * are in `headers` for the filter or the guard to write. The rule name and the caller key are never in it,
 * so the answer is the same for a known and an unknown account.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-BE-07
 * @story    US-PLT01-007
 * @subtask  ST-PLT01-007-BE-07
 * @contract none
 * @ac       AC-US-PLT01-007-01
 * @dependencies BaseException
 */
export class RateLimitedException extends BaseException {
  static readonly CODE = 'RATE_LIMITED';
  static readonly MESSAGE = 'Too many requests. Try again later.';

  readonly headers: Readonly<Record<string, string>>;

  constructor(detail: RateLimitedDetail) {
    super(RateLimitedException.CODE, RateLimitedException.MESSAGE, 429);
    this.headers = {
      'Retry-After': String(Math.max(1, Math.ceil(detail.retryAfterSeconds))),
      'X-RateLimit-Limit': String(detail.limit),
      'X-RateLimit-Remaining': '0',
    };
  }
}
