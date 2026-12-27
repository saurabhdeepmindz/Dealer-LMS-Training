/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/code-attempts.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-06
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind policy
 */
import { CodeRateLimitedException } from '../errors/code-rate-limited.exception.js';
import type { OneTimeCode } from '../models/one-time-code.model.js';
import type { OneTimeCodeRepository } from '../repositories/one-time-code/contract.js';

/** The numbers the policy reads (OneTimeCodeSettings of config/one-time-code.ts, passed in so the library never imports the config). */
export interface AttemptSettings {
  readonly resendWaitSeconds: number;
  readonly requestsPerHour: number;
  readonly maxTries: number;
  readonly lockSeconds: number;
}

/** What the policy needs of RateLimiter.hit: it throws when the rule is used up. */
export interface HitLimiter {
  hit(key: string, rule: { readonly name: string; readonly limit: number; readonly windowSeconds: number }): Promise<void>;
}

const HOUR_SECONDS = 3600;

/** The wait left in a refusal of the limiter: its Retry-After header, or its retryAfterSeconds, or the window itself. */
const waitOf = (error: unknown, fallback: number): number => {
  const e = error as { code?: unknown; headers?: Record<string, string>; retryAfterSeconds?: unknown };
  const header = Number(e?.headers?.['Retry-After']);
  if (Number.isFinite(header) && header > 0) return header;
  return typeof e?.retryAfterSeconds === 'number' && e.retryAfterSeconds > 0 ? e.retryAfterSeconds : fallback;
};

/**
 * CodeAttemptsPolicy: assertCanRequest, recordWrong, isLocked. The limits on asking for a code and on guessing it.
 * In plain words: `assertCanRequest` allows one code request for a number every wait period (30 seconds) and a limited number an
 * hour (5), counted on the keyed hash of the number (RateLimiter.hit), and throws CodeRateLimitedException with the wait left; the
 * answer is the same whether or not the number has an account. `recordWrong` counts a wrong try on the code in one conditional
 * update and locks the code when the tries reach the limit; it gives the tries left. `isLocked` is true when the code is locked
 * at the given time. The numbers come from OneTimeCodeConfig, never from this file.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-06
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-06
 * @contract API-AUTH-02
 * @ac       AC-US-CUS01-004-04, AC-US-CUS01-004-05, AC-US-CUS01-004-06
 * @owasp A07 AC-SEC-CUS-04-02
 * @dependencies OneTimeCodeConfig (ST-CUS01-004-BE-11); RateLimiter.hit (ST-PLT01-007-BE-03); CodeRateLimitedException (ST-CUS01-004-BE-10); OneTimeCodeRepository.addTry (ST-CUS01-004-BE-09)
 */
export class CodeAttemptsPolicy {
  constructor(
    private readonly deps: {
      readonly settings: AttemptSettings;
      readonly limiter: HitLimiter;
      readonly codes: Pick<OneTimeCodeRepository, 'addTry'>;
      readonly now: () => number;
    },
  ) {}

  async assertCanRequest(tenantId: string, mobileHash: string): Promise<void> {
    const { resendWaitSeconds, requestsPerHour } = this.deps.settings;
    const key = `otc:${tenantId}:${mobileHash}`;
    try {
      await this.deps.limiter.hit(key, { name: 'otc-wait', limit: 1, windowSeconds: resendWaitSeconds });
    } catch (error) {
      throw new CodeRateLimitedException(waitOf(error, resendWaitSeconds), error);
    }
    try {
      await this.deps.limiter.hit(key, { name: 'otc-hour', limit: requestsPerHour, windowSeconds: HOUR_SECONDS });
    } catch (error) {
      throw new CodeRateLimitedException(waitOf(error, HOUR_SECONDS), error);
    }
  }

  async recordWrong(tenantId: string, code: Pick<OneTimeCode, 'id'>): Promise<number> {
    const { maxTries, lockSeconds } = this.deps.settings;
    const lockedUntil = new Date(this.deps.now() + lockSeconds * 1000).toISOString();
    const result = await this.deps.codes.addTry(tenantId, code.id, maxTries, lockedUntil);
    return result ? Math.max(0, maxTries - result.tries) : 0;
  }

  isLocked(code: Pick<OneTimeCode, 'locked_until'>, at: number = this.deps.now()): boolean {
    return code.locked_until !== null && code.locked_until !== undefined && Date.parse(code.locked_until) > at;
  }
}
