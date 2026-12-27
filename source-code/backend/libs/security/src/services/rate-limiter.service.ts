/**
 * @file    rate-limiter.service.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/rate-limiter.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-007-BE-01
 * @story   US-PLT01-007
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RateLimiter: hit, peek. Limits and fail-closed checks. In plain words: Call hit(key, rule) for a limit that depends on a business key (for example a mobile number).
 */

import { createHash } from 'node:crypto';
import type { CachePort } from '@libs/infrastructure';
import { RateLimitedException } from '../errors/rate-limited.exception.js';
import type { RateLimitRule } from '../guards/rate-limit.guard.js';

/**
 * RateLimiter: hit, peek. Limits and fail-closed checks.
 * In plain words: Call hit(key, rule) for a limit that depends on a business key (for example a mobile number).
 * The cache key is `rl:<rule name>:<sha-256 of the caller key>`, so a mobile number or an address never sits
 * readable in the cache. The refusal does not depend on the key, so it is the same for known and unknown accounts.
 * A cache failure is not caught: the call is not allowed when it cannot be counted.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-BE-01
 * @story    US-PLT01-007
 * @subtask  ST-PLT01-007-BE-01
 * @contract none
 * @ac       AC-US-PLT01-007-01
 * @owasp A04 AC-SEC-PLT-22
 * @dependencies CachePort.incrementWithExpiry
 */
export class RateLimiter {
  constructor(private readonly cache: CachePort) {}

  /**
   * RateLimiter.hit: Size, page-size and rate limits with the standard error
   * In plain words: counts one call; throws RateLimitedException when the count passes the limit of the rule.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-01
   * @contract none
   * @ac       AC-US-PLT01-007-01
   * @dependencies CachePort.incrementWithExpiry
   */
  async hit(key: string, rule: RateLimitRule): Promise<void> {
    RateLimiter.assertRule(rule);
    const count = await this.cache.incrementWithExpiry(RateLimiter.cacheKey(key, rule), rule.windowSeconds);
    if (count > rule.limit) {
      throw new RateLimitedException({ limit: rule.limit, retryAfterSeconds: rule.windowSeconds });
    }
  }

  /**
   * RateLimiter.peek: the current count of a caller under a rule, without adding one.
   * In plain words: helper of hit for screens and tests that need to know how many calls are used.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-01
   * @contract none
   * @ac       AC-US-PLT01-007-01
   */
  async peek(key: string, rule: RateLimitRule): Promise<number> {
    const stored = await this.cache.get(RateLimiter.cacheKey(key, rule));
    const count = Number(stored);
    return stored === null || !Number.isFinite(count) ? 0 : count;
  }

  private static cacheKey(key: string, rule: RateLimitRule): string {
    return `rl:${rule.name}:${createHash('sha256').update(String(key)).digest('hex')}`;
  }

  private static assertRule(rule: RateLimitRule): void {
    const whole = (n: unknown): boolean => typeof n === 'number' && Number.isInteger(n) && n >= 1;
    if (!rule?.name || !whole(rule.limit) || !whole(rule.windowSeconds)) {
      throw new Error('RateLimiter: the rule needs a name, a limit and a window (positive whole numbers)');
    }
  }
}
