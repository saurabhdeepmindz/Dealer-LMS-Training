/**
 * @file    plt01-007-limits.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-IN-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the two security tests of the story "Platform limits oversized and too frequent
 * requests and refuses when a security check fails", run against the built classes (guard, limiter,
 * page-size policy, cache adapter, fail-closed runner, standard error filter) and the Terraform
 * file. Terraform validate / plan is NOT run (no Terraform binary); the file is read and its
 * settings asserted. Results go to docs/releases/R1/sprints/S01/test-results/security/.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ArgumentsHost, ExecutionContext } from '@nestjs/common';
import { BaseException } from '@libs/common';
import { StandardErrorFilter } from '@libs/core';
import { CachePort, RedisCacheAdapter } from '@libs/infrastructure';
import type { RedisLike } from '@libs/infrastructure';
import { MaskedLogger, SECURITY_EVENT_MARKER, SecurityEventEmitter } from '@libs/observability';
import {
  CheckFailedException,
  FailClosedRunner,
  RateLimit,
  RateLimitGuard,
  RateLimitedException,
  RateLimiter,
  RequestLimitsPolicy,
} from '@libs/security';
import type { RateLimitRule } from '@libs/security';

const TF = join(import.meta.dirname, '..', '..', '..', 'infra', 'terraform', 'waf-rules.tf');
const REQUEST_ID = 'req-12345678';

/** A Redis-style client in memory: INCR with a window, SET NX EX, GET. */
class MemoryRedis implements RedisLike {
  readonly data = new Map<string, number>();
  async eval(_script: string, _n: number, ...args: (string | number)[]): Promise<unknown> {
    const key = String(args[0]);
    const next = (this.data.get(key) ?? 0) + 1;
    this.data.set(key, next);
    return next;
  }
  async set(key: string, _v: string, _m: 'EX', _t: number, _f: 'NX'): Promise<'OK' | null> {
    if (this.data.has(key)) return null;
    this.data.set(key, 1);
    return 'OK';
  }
  async get(key: string): Promise<string | null> {
    return this.data.has(key) ? String(this.data.get(key)) : null;
  }
}

const RULE: RateLimitRule = { name: 'sign-in', limit: 3, windowSeconds: 300 };
class Routes {
  @RateLimit(RULE)
  signIn() {}
}
const context = (ip: string) =>
  ({
    getHandler: () => Routes.prototype.signIn,
    getClass: () => Routes,
    switchToHttp: () => ({ getRequest: () => ({ ip }) }),
  }) as unknown as ExecutionContext;

const answerOf = (exception: unknown) => {
  const sent: { status?: number; body?: unknown } = {};
  const res = { status: (s: number) => ((sent.status = s), res), json: (b: unknown) => void (sent.body = b) };
  const host = {
    switchToHttp: () => ({ getResponse: () => res, getRequest: () => ({ headers: { 'x-request-id': REQUEST_ID } }) }),
  } as unknown as ArgumentsHost;
  new StandardErrorFilter(new MaskedLogger(() => undefined)).catch(exception, host);
  return sent;
};

describe('US-PLT01-007 security tests', () => {
  /**
   * @tc TC-PLT01-007-S01
   * @ac AC-US-PLT01-007-01
   * @owasp A04 AC-SEC-PLT-22 (size, page-size and rate limits)
   * Given a request beyond the stated size, page size or rate, when it is sent,
   * then it is refused or limited with the standard error.
   */
  it('TC-PLT01-007-S01 oversized and too frequent requests are limited', async () => {
    // 1. rate: the guard lets the limit through and refuses the next call with the standard 429 body and headers
    const guard = new RateLimitGuard(new RateLimiter(new RedisCacheAdapter(new MemoryRedis())), { name: 'default', limit: 100, windowSeconds: 60 });
    for (let i = 0; i < RULE.limit; i++) await expect(guard.canActivate(context('10.0.0.7'))).resolves.toBe(true);
    const refused = await guard.canActivate(context('10.0.0.7')).then(
      () => undefined,
      (e: unknown) => e,
    );
    expect(refused).toBeInstanceOf(RateLimitedException);
    const answer = answerOf(refused);
    expect(answer.status).toBe(429);
    expect(answer.body).toEqual({ code: 'RATE_LIMITED', message: RateLimitedException.MESSAGE, requestId: REQUEST_ID, fields: [] });
    expect((refused as RateLimitedException).headers['X-RateLimit-Limit']).toBe('3');
    await expect(guard.canActivate(context('10.0.0.8'))).resolves.toBe(true); // another caller is not affected

    // 2. page size: above the maximum is refused with the standard error naming the field, nothing is read
    const policy = new RequestLimitsPolicy({ maxPageSize: 100 });
    expect(() => policy.assertWithin(100)).not.toThrow();
    let tooBig: unknown;
    try {
      policy.assertWithin(5000);
    } catch (e) {
      tooBig = e;
    }
    expect(tooBig).toBeInstanceOf(BaseException);
    const pageAnswer = answerOf(tooBig);
    expect(pageAnswer.status).toBe(422);
    expect(JSON.stringify(pageAnswer.body)).toContain('pageSize');
    expect(JSON.stringify(pageAnswer.body)).not.toContain('5000');

    // 3. edge: the Terraform file blocks an address past the rate limit and is attached to the load balancer
    const tf = readFileSync(TF, 'utf8').split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
    expect(tf).toMatch(/rate_based_statement\s*\{[^}]*limit\s*=\s*var\.waf_rate_limit[^}]*aggregate_key_type\s*=\s*"IP"/s);
    expect(tf).toMatch(/action\s*\{\s*block\s*\{\s*\}\s*\}/);
    expect(tf).toMatch(/web_acl_arn\s*=\s*aws_wafv2_web_acl\.edge\.arn/);
  });

  /**
   * @tc TC-PLT01-007-S02
   * @ac AC-US-PLT01-007-02
   * @owasp A04 AC-SEC-PLT-24 (fail closed)
   * Given an error inside a security check, when the request is handled,
   * then it is refused with the standard error, never allowed.
   */
  it('TC-PLT01-007-S02 a failing security check refuses the request (fail closed)', async () => {
    const lines: string[] = [];
    const emitter = new SecurityEventEmitter(new MaskedLogger((_l, line) => lines.push(line)));
    const runner = new FailClosedRunner(emitter, { timeoutMs: 30 });
    const failures: [string, () => unknown][] = [
      ['permission lookup throws', () => { throw new Error('permission lookup: db host 10.1.2.3 refused'); }],
      ['token check rejects', async () => { throw new Error('token check: key store down'); }],
      ['outside identity service never answers', () => new Promise(() => {})],
      ['check returns nothing', async () => undefined],
    ];
    let reachedRoute = 0;
    for (const [, check] of failures) {
      const refused = await runner.runOrThrow(check, { tenant: 'hero', route: '/v1/learners' }).then(
        () => { reachedRoute++; return undefined; },
        (e: unknown) => e,
      );
      expect(refused).toBeInstanceOf(CheckFailedException);
      const answer = answerOf(refused);
      expect(answer.status).toBe(403);
      expect(answer.body).toEqual({ code: 'CHECK_FAILED', message: CheckFailedException.MESSAGE, requestId: REQUEST_ID, fields: [] });
      expect(JSON.stringify(answer.body)).not.toMatch(/10\.1\.2\.3|permission lookup|key store|token check/);
    }
    expect(reachedRoute).toBe(0); // never allowed

    // each refusal wrote one counted security-event line without the cause
    const events = lines.filter((l) => JSON.parse(l).message === SECURITY_EVENT_MARKER);
    expect(events).toHaveLength(failures.length);
    expect(lines.join('\n')).not.toMatch(/10\.1\.2\.3|key store/);

    // a failing cache under the rate limit also refuses (the guard never allows on an error)
    class DownCache extends CachePort {
      override async incrementWithExpiry(): Promise<number> {
        throw new Error('cache down');
      }
    }
    const guard = new RateLimitGuard(new RateLimiter(new DownCache()), { name: 'default', limit: 100, windowSeconds: 60 });
    await expect(guard.canActivate(context('10.0.0.7'))).rejects.toThrow();

    // a check that answers is let through
    await expect(runner.runOrThrow(async () => 'ok')).resolves.toBe('ok');
  });
});
