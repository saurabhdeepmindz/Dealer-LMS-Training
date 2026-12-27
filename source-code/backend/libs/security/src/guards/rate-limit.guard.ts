/**
 * @file    rate-limit.guard.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/guards/rate-limit.guard.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-007-BE-02
 * @story   US-PLT01-007
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RateLimitGuard: canActivate. Limits and fail-closed checks. In plain words: Put @RateLimit(rule) on a route; global default rule applies to all others.
 */

import { SetMetadata } from '@nestjs/common';
import type { CanActivate, ExecutionContext } from '@nestjs/common';

/** One rate rule: the name keeps counters apart, `limit` calls are allowed in `windowSeconds`. */
export interface RateLimitRule {
  readonly name: string;
  readonly limit: number;
  readonly windowSeconds: number;
}

/** What the guard needs from RateLimiter (kept structural so the guard has no import of the service). */
export interface RateLimitChecker {
  hit(key: string, rule: RateLimitRule): Promise<unknown>;
}

const RATE_LIMIT_KEY = 'plt01:rate-limit-rule';
const UNKNOWN_CALLER = 'unknown';

/** Route decorator: `@RateLimit(rule)` replaces the global default rule on a route or controller. */
export const RateLimit = (rule: RateLimitRule): MethodDecorator & ClassDecorator => SetMetadata(RATE_LIMIT_KEY, rule);

/**
 * RateLimitGuard: canActivate. Limits and fail-closed checks.
 * In plain words: Put @RateLimit(rule) on a route; global default rule applies to all others.
 * The caller key is the address the server resolved (`request.ip`); a forwarded header never chooses it.
 * An error of the limiter (cache down) is not swallowed: the request is refused, never allowed.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-BE-02
 * @story    US-PLT01-007
 * @subtask  ST-PLT01-007-BE-02
 * @contract none
 * @ac       AC-US-PLT01-007-01
 * @dependencies RateLimiter.hit
 */
export class RateLimitGuard implements CanActivate {
  constructor(
    private readonly limiter: RateLimitChecker,
    private readonly defaultRule: RateLimitRule,
  ) {}

  /**
   * RateLimitGuard.canActivate: refuses a request that passes the rate rule of its route.
   * In plain words: counts the call for this caller; past the limit the limiter throws and the route does not run.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-02
   * @contract none
   * @ac       AC-US-PLT01-007-01
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const rule = this.ruleOf(context);
    const request = context.switchToHttp().getRequest<{ ip?: unknown }>();
    const caller = typeof request?.ip === 'string' && request.ip !== '' ? request.ip : UNKNOWN_CALLER;
    await this.limiter.hit(caller, rule);
    return true;
  }

  private ruleOf(context: ExecutionContext): RateLimitRule {
    const handler = context.getHandler();
    const own = Reflect.getMetadata(RATE_LIMIT_KEY, handler) ?? Reflect.getMetadata(RATE_LIMIT_KEY, context.getClass());
    return (own as RateLimitRule | undefined) ?? this.defaultRule;
  }
}
