/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-rate-limited.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-10
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind exception
 */
import { BaseException } from '@libs/common';

/**
 * CodeRateLimitedException: standard refusal 429 with code CODE_RATE_LIMITED. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: Too many codes were asked for. Wait and try again. The answer is the same whether or not the number has an
 * account; it carries the seconds left to wait in `retryAfterSeconds`, in the Retry-After header and as the field retryAfterSeconds of the body.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-004-BE-10
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-10
 * @contract none
 * @dependencies none (framework only)
 */
export class CodeRateLimitedException extends BaseException {
  static readonly CODE = 'CODE_RATE_LIMITED';
  static readonly MESSAGE = 'Too many codes were asked for. Wait a little and try again.';

  /** Whole seconds to wait, at least 1. */
  readonly retryAfterSeconds: number;
  readonly headers: Readonly<Record<string, string>>;

  constructor(retryAfterSeconds: number, cause?: unknown) {
    const seconds = Number.isFinite(retryAfterSeconds) ? Math.max(1, Math.ceil(retryAfterSeconds)) : 1;
    // The wait is also a field of the body: the platform error filter does not write the headers of an exception.
    super(CodeRateLimitedException.CODE, CodeRateLimitedException.MESSAGE, 429, [{ field: 'retryAfterSeconds', message: String(seconds) }], cause);
    this.retryAfterSeconds = seconds;
    this.headers = { 'Retry-After': String(seconds) };
  }
}
