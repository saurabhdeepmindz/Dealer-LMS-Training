/**
 * @file    rate-limiter.service.spec.ts
 * @module  Security
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-BE-01
 * @tc      TC-PLT01-007-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: RateLimiter counts calls per rule and caller key in the cache; the call past the
 * limit is refused with RateLimitedException; the cache never sees a readable business key.
 */
import { describe, expect, it } from 'vitest';
import { CachePort } from '@libs/infrastructure';
import { RateLimitedException } from '../errors/rate-limited.exception.js';
import { RateLimiter } from './rate-limiter.service.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  readonly windows: number[] = [];
  async incrementWithExpiry(key: string, windowSeconds: number): Promise<number> {
    this.windows.push(windowSeconds);
    const n = (this.counts.get(key) ?? 0) + 1;
    this.counts.set(key, n);
    return n;
  }
  async get(key: string): Promise<string | null> {
    return this.counts.has(key) ? String(this.counts.get(key)) : null;
  }
}
const RULE = { name: 'sign-in', limit: 3, windowSeconds: 300 };
const attempt = async (fn: () => Promise<unknown>): Promise<unknown> => {
  try {
    await fn();
  } catch (e) {
    return e;
  }
  return undefined;
};

describe('RateLimiter.hit', () => {
  it('lets the calls up to the limit pass and refuses the next with RateLimitedException (429, limit headers)', async () => {
    const limiter = new RateLimiter(new MemoryCache());
    for (let i = 0; i < 3; i++) await limiter.hit('10.0.0.7', RULE);
    const e = (await attempt(() => limiter.hit('10.0.0.7', RULE))) as RateLimitedException;
    expect(e).toBeInstanceOf(RateLimitedException);
    expect(e.status).toBe(429);
    expect(e.headers['X-RateLimit-Limit']).toBe('3');
    expect(e.headers['Retry-After']).toBe('300');
  });

  it('counts each rule and each caller key apart', async () => {
    const limiter = new RateLimiter(new MemoryCache());
    for (let i = 0; i < 3; i++) await limiter.hit('a', RULE);
    await expect(limiter.hit('b', RULE)).resolves.toBeUndefined();
    await expect(limiter.hit('a', { ...RULE, name: 'other' })).resolves.toBeUndefined();
  });

  it('asks the cache for the window of the rule', async () => {
    const cache = new MemoryCache();
    await new RateLimiter(cache).hit('a', RULE);
    expect(cache.windows).toEqual([300]);
  });

  it('keeps the caller key out of the cache key: a mobile number is only seen as a hash', async () => {
    const cache = new MemoryCache();
    await new RateLimiter(cache).hit('+91 98765 43210', RULE);
    const [key] = [...cache.counts.keys()];
    expect(key).toMatch(/^rl:sign-in:[0-9a-f]{64}$/);
    expect(key).not.toContain('98765');
  });

  it('gives the same refusal for a known and an unknown account (nothing in it depends on the key)', async () => {
    const limiter = new RateLimiter(new MemoryCache());
    for (let i = 0; i < 3; i++) {
      await limiter.hit('known@x.com', RULE);
      await limiter.hit('unknown@x.com', RULE);
    }
    const a = (await attempt(() => limiter.hit('known@x.com', RULE))) as RateLimitedException;
    const b = (await attempt(() => limiter.hit('unknown@x.com', RULE))) as RateLimitedException;
    expect(a.toBody('req-12345678')).toEqual(b.toBody('req-12345678'));
    expect(a.headers).toEqual(b.headers);
  });

  it('does not swallow a cache failure: the call is not allowed when the count cannot be made (fail closed)', async () => {
    class Down extends CachePort {}
    await expect(new RateLimiter(new Down()).hit('a', RULE)).rejects.toThrow(/no adapter/i);
  });

  it('refuses a rule that is not valid (limit or window not a positive whole number)', async () => {
    const limiter = new RateLimiter(new MemoryCache());
    await expect(limiter.hit('a', { name: 'x', limit: 0, windowSeconds: 60 })).rejects.toThrow();
    await expect(limiter.hit('a', { name: 'x', limit: 5, windowSeconds: Number.NaN })).rejects.toThrow();
  });
});

describe('RateLimiter.peek', () => {
  it('reads the count without adding one', async () => {
    const limiter = new RateLimiter(new MemoryCache());
    expect(await limiter.peek('a', RULE)).toBe(0);
    await limiter.hit('a', RULE);
    await limiter.hit('a', RULE);
    expect(await limiter.peek('a', RULE)).toBe(2);
    expect(await limiter.peek('a', RULE)).toBe(2);
  });
});
