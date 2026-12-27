/**
 * @file    rate-limit.guard.spec.ts
 * @module  Security
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-BE-02
 * @tc      TC-PLT01-007-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a route with @RateLimit(rule) is counted per caller; past the limit the request
 * is refused before the route runs; any other route uses the global default rule.
 */
import { describe, expect, it } from 'vitest';
import type { ExecutionContext } from '@nestjs/common';
import { RateLimit, RateLimitGuard } from './rate-limit.guard.js';
import type { RateLimitRule } from './rate-limit.guard.js';

const DEFAULT: RateLimitRule = { name: 'default', limit: 100, windowSeconds: 60 };
const STRICT: RateLimitRule = { name: 'sign-in', limit: 5, windowSeconds: 300 };

class Routes {
  @RateLimit(STRICT)
  signIn() {}
  list() {}
}

const contextOf = (handler: () => void, req: Record<string, unknown> = { ip: '10.0.0.7' }) =>
  ({
    getHandler: () => handler,
    getClass: () => Routes,
    switchToHttp: () => ({ getRequest: () => req }),
  }) as unknown as ExecutionContext;

const recorder = (fail?: Error) => {
  const calls: { key: string; rule: RateLimitRule }[] = [];
  return {
    calls,
    limiter: {
      hit: async (key: string, rule: RateLimitRule) => {
        calls.push({ key, rule });
        if (fail) throw fail;
      },
    },
  };
};

describe('RateLimitGuard.canActivate', () => {
  it('counts a route that carries @RateLimit with that rule and lets it pass under the limit', async () => {
    const { calls, limiter } = recorder();
    const guard = new RateLimitGuard(limiter, DEFAULT);
    await expect(guard.canActivate(contextOf(Routes.prototype.signIn))).resolves.toBe(true);
    expect(calls).toEqual([{ key: '10.0.0.7', rule: STRICT }]);
  });

  it('applies the global default rule to a route without @RateLimit', async () => {
    const { calls, limiter } = recorder();
    await new RateLimitGuard(limiter, DEFAULT).canActivate(contextOf(Routes.prototype.list));
    expect(calls[0].rule).toBe(DEFAULT);
  });

  it('refuses the request (the error of the limiter reaches the filter) when the limit is passed', async () => {
    const over = new Error('limited');
    const { limiter } = recorder(over);
    await expect(new RateLimitGuard(limiter, DEFAULT).canActivate(contextOf(Routes.prototype.signIn))).rejects.toBe(over);
  });

  it('never allows when the limiter fails (fail closed): the request does not reach the route', async () => {
    const { limiter } = recorder(new Error('cache down'));
    let reached = false;
    try {
      if (await new RateLimitGuard(limiter, DEFAULT).canActivate(contextOf(Routes.prototype.list))) reached = true;
    } catch {
      /* refused */
    }
    expect(reached).toBe(false);
  });

  it('uses one fixed caller key when the request has no address, never an empty key', async () => {
    const { calls, limiter } = recorder();
    await new RateLimitGuard(limiter, DEFAULT).canActivate(contextOf(Routes.prototype.list, {}));
    expect(calls[0].key).toBe('unknown');
  });

  it('does not let a forwarded header choose the key (only the address the server resolved)', async () => {
    const { calls, limiter } = recorder();
    await new RateLimitGuard(limiter, DEFAULT).canActivate(
      contextOf(Routes.prototype.list, { ip: '10.0.0.7', headers: { 'x-forwarded-for': '1.2.3.4' } }),
    );
    expect(calls[0].key).toBe('10.0.0.7');
  });
});
