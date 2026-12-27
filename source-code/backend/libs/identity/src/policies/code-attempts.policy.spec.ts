/**
 * @file    code-attempts.policy.spec.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-06
 * @tc      TC-CUS01-004-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: each rule at its limit, one below and one above: one request per wait period and a limited number an hour, a refusal that is the same for every number, wrong tries counted once each and the code locked at the limit.
 */
import { describe, expect, it } from 'vitest';
import { RateLimiter, RateLimitedException } from '@libs/security';
import { CachePort } from '@libs/infrastructure';
import { CodeRateLimitedException } from '../errors/code-rate-limited.exception.js';
import { OneTimeCode } from '../models/one-time-code.model.js';
import { InMemoryOneTimeCodeRepository } from '../repositories/one-time-code/in-memory.fakes.js';
import { CodeAttemptsPolicy } from './code-attempts.policy.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> {
    const n = (this.counts.get(key) ?? 0) + 1;
    this.counts.set(key, n);
    return n;
  }
  async get(key: string): Promise<string | null> {
    return this.counts.has(key) ? String(this.counts.get(key)) : null;
  }
}
const SETTINGS = { resendWaitSeconds: 30, requestsPerHour: 5, maxTries: 5, lockSeconds: 900 };
const NOW = Date.parse('2026-12-27T10:00:00.000Z');
const make = (settings = SETTINGS) => {
  const cache = new MemoryCache();
  const codes = new InMemoryOneTimeCodeRepository();
  return { cache, codes, policy: new CodeAttemptsPolicy({ settings, limiter: new RateLimiter(cache), codes, now: () => NOW }) };
};
const code = (over: Record<string, unknown> = {}) => ({ id: 'o1', tenant_id: 't1', registration_id: 'r1', code_hash: 'h'.repeat(64), issued_at: '2026-12-27T10:00:00.000Z', expires_at: '2026-12-27T10:05:00.000Z', tries: 0, locked_until: null, status: 'issued', ...over }) as never;
const refused = async (p: Promise<unknown>) => (await p.catch((e: unknown) => e)) as CodeRateLimitedException;

describe('CodeAttemptsPolicy.assertCanRequest', () => {
  it('allows the first request for a number', async () => {
    await expect(make().policy.assertCanRequest('t1', 'hash-a')).resolves.toBeUndefined();
  });

  it('S03 refuses a second request inside the wait period with the standard 429 and the wait left', async () => {
    const { policy } = make();
    await policy.assertCanRequest('t1', 'hash-a');
    const err = await refused(policy.assertCanRequest('t1', 'hash-a'));
    expect(err).toBeInstanceOf(CodeRateLimitedException);
    expect([err.status, err.code, err.retryAfterSeconds]).toEqual([429, 'CODE_RATE_LIMITED', 30]);
  });

  it('keeps the numbers apart: another number or another tenant is not limited by the first', async () => {
    const { policy } = make();
    await policy.assertCanRequest('t1', 'hash-a');
    await expect(policy.assertCanRequest('t1', 'hash-b')).resolves.toBeUndefined();
    await expect(policy.assertCanRequest('t2', 'hash-a')).resolves.toBeUndefined();
  });

  it('S03 refuses the request over the hourly limit: one below passes, the limit passes, one above is refused', async () => {
    const { policy, cache } = make({ ...SETTINGS, resendWaitSeconds: 5, requestsPerHour: 3 });
    const results: boolean[] = [];
    for (let i = 0; i < 5; i += 1) {
      for (const k of [...cache.counts.keys()].filter((x) => x.includes('otc-wait'))) cache.counts.delete(k);
      results.push(await policy.assertCanRequest('t1', 'hash-a').then(() => true, () => false));
    }
    expect(results).toEqual([true, true, true, false, false]);
  });

  it('S03 the hourly refusal tells the wait left as an hour at most', async () => {
    const { policy, cache } = make({ ...SETTINGS, requestsPerHour: 1 });
    await policy.assertCanRequest('t1', 'hash-a');
    for (const k of [...cache.counts.keys()].filter((x) => x.includes('otc-wait'))) cache.counts.delete(k);
    const err = await refused(policy.assertCanRequest('t1', 'hash-a'));
    expect(err.retryAfterSeconds).toBe(3600);
  });

  it('S03 the refusal is the same body whatever the number: it never says whether the number has an account', async () => {
    const a = make();
    const b = make();
    await a.policy.assertCanRequest('t1', 'known-number-hash');
    await b.policy.assertCanRequest('t1', 'unknown-number-hash');
    const ea = await refused(a.policy.assertCanRequest('t1', 'known-number-hash'));
    const eb = await refused(b.policy.assertCanRequest('t1', 'unknown-number-hash'));
    expect(ea.toBody('r-1')).toEqual(eb.toBody('r-1'));
    expect(JSON.stringify(ea.toBody('r-1'))).not.toMatch(/hash|number-hash/);
  });

  it('reads the numbers from the settings it is given, none written in the class', async () => {
    const { policy } = make({ ...SETTINGS, resendWaitSeconds: 77 });
    await policy.assertCanRequest('t1', 'hash-a');
    expect((await refused(policy.assertCanRequest('t1', 'hash-a'))).retryAfterSeconds).toBe(77);
  });

  it('takes the wait from a limiter that says it in its own refusal', async () => {
    const policy = new CodeAttemptsPolicy({ settings: SETTINGS, limiter: { hit: async () => { throw new RateLimitedException({ limit: 1, retryAfterSeconds: 12 }); } }, codes: new InMemoryOneTimeCodeRepository(), now: () => NOW });
    expect((await refused(policy.assertCanRequest('t1', 'h'))).retryAfterSeconds).toBe(12);
  });
});

describe('CodeAttemptsPolicy.recordWrong', () => {
  it('counts one wrong try and gives the tries left: 4, 3, 2, 1, 0', async () => {
    const { policy, codes } = make();
    await codes.insert('t1', code());
    const left: number[] = [];
    for (let i = 0; i < 5; i += 1) left.push(await policy.recordWrong('t1', { id: 'o1' }));
    expect(left).toEqual([4, 3, 2, 1, 0]);
  });

  it('locks the code at the limit, until the lock time from the settings', async () => {
    const { policy, codes } = make({ ...SETTINGS, maxTries: 2 });
    await codes.insert('t1', code());
    await policy.recordWrong('t1', { id: 'o1' });
    expect((await codes.latestFor('t1', 'r1'))?.status).toBe('issued');
    await policy.recordWrong('t1', { id: 'o1' });
    const locked = await codes.latestFor('t1', 'r1');
    expect([locked?.status, locked?.locked_until]).toEqual(['locked', '2026-12-27T10:15:00.000Z']);
  });

  it('gives 0 left for a code that is no longer issued, and counts nothing for another tenant', async () => {
    const { policy, codes } = make();
    await codes.insert('t1', code());
    expect(await policy.recordWrong('t2', { id: 'o1' })).toBe(0);
    expect((await codes.latestFor('t1', 'r1'))?.tries).toBe(0);
    await codes.markUnsent('t1', 'o1');
    expect(await policy.recordWrong('t1', { id: 'o1' })).toBe(0);
  });
});

describe('CodeAttemptsPolicy.isLocked', () => {
  it('is true when locked_until is later than now, false when it is earlier, equal or empty', () => {
    const { policy } = make();
    expect(policy.isLocked(OneTimeCode.from(code({ locked_until: '2026-12-27T10:00:00.001Z' })))).toBe(true);
    expect(policy.isLocked(OneTimeCode.from(code({ locked_until: '2026-12-27T10:00:00.000Z' })))).toBe(false);
    expect(policy.isLocked(OneTimeCode.from(code({ locked_until: '2026-12-27T09:59:59.999Z' })))).toBe(false);
    expect(policy.isLocked(OneTimeCode.from(code()))).toBe(false);
    expect(policy.isLocked(OneTimeCode.from(code({ locked_until: '2026-12-27T10:30:00.000Z' })), NOW + 31 * 60 * 1000)).toBe(false);
  });
});
