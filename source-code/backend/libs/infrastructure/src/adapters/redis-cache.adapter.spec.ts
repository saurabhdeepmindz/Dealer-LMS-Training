/**
 * @file    redis-cache.adapter.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-BE-06
 * @tc      TC-PLT01-007-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the adapter keeps the three CachePort promises on top of a small Redis-style
 * client. The real client package is not installed, so the adapter is written against a minimal
 * interface and tested here with an in-memory fake that behaves like Redis (decision log).
 */
import { describe, expect, it } from 'vitest';
import { CachePort } from '../ports/cache.port.js';
import { INCREMENT_SCRIPT, RedisCacheAdapter } from './redis-cache.adapter.js';
import type { RedisLike } from './redis-cache.adapter.js';

class FakeRedis implements RedisLike {
  readonly data = new Map<string, { value: string; expiresAt: number }>();
  readonly calls: string[] = [];
  now = 0;
  private live(key: string) {
    const e = this.data.get(key);
    return e && e.expiresAt > this.now ? e : undefined;
  }
  async eval(script: string, numKeys: number, ...args: (string | number)[]): Promise<unknown> {
    this.calls.push('eval');
    expect(script).toBe(INCREMENT_SCRIPT);
    expect(numKeys).toBe(1);
    const [key, seconds] = args as [string, number];
    const e = this.live(key);
    if (!e) {
      this.data.set(key, { value: '1', expiresAt: this.now + Number(seconds) * 1000 });
      return 1;
    }
    e.value = String(Number(e.value) + 1);
    return Number(e.value);
  }
  async set(key: string, value: string, mode: 'EX', ttl: number, flag: 'NX'): Promise<'OK' | null> {
    this.calls.push('set');
    expect([mode, flag]).toEqual(['EX', 'NX']);
    if (this.live(key)) return null;
    this.data.set(key, { value, expiresAt: this.now + ttl * 1000 });
    return 'OK';
  }
  async get(key: string): Promise<string | null> {
    return this.live(key)?.value ?? null;
  }
}

describe('RedisCacheAdapter', () => {
  it('is a CachePort', () => {
    expect(new RedisCacheAdapter(new FakeRedis())).toBeInstanceOf(CachePort);
  });

  it('incrementWithExpiry counts 1, 2, 3 in one atomic call each and starts the expiry only with the first', async () => {
    const redis = new FakeRedis();
    const cache = new RedisCacheAdapter(redis);
    expect(await cache.incrementWithExpiry('rl:a', 60)).toBe(1);
    redis.now = 30_000;
    expect(await cache.incrementWithExpiry('rl:a', 60)).toBe(2);
    expect(redis.data.get('rl:a')!.expiresAt).toBe(60_000);
    expect(redis.calls).toEqual(['eval', 'eval']);
  });

  it('starts a new count after the window has passed', async () => {
    const redis = new FakeRedis();
    const cache = new RedisCacheAdapter(redis);
    await cache.incrementWithExpiry('rl:a', 60);
    await cache.incrementWithExpiry('rl:a', 60);
    redis.now = 61_000;
    expect(await cache.incrementWithExpiry('rl:a', 60)).toBe(1);
  });

  it('the script sets the expiry only when the count is 1 and does both in one script (atomic)', () => {
    expect(INCREMENT_SCRIPT).toMatch(/INCR/);
    expect(INCREMENT_SCRIPT).toMatch(/==\s*1/);
    expect(INCREMENT_SCRIPT).toMatch(/EXPIRE/);
  });

  it('setIfAbsent is true once and false after; get returns the first value, null when absent or expired', async () => {
    const redis = new FakeRedis();
    const cache = new RedisCacheAdapter(redis);
    expect(await cache.setIfAbsent('call:1', 'seen', 30)).toBe(true);
    expect(await cache.setIfAbsent('call:1', 'again', 30)).toBe(false);
    expect(await cache.get('call:1')).toBe('seen');
    expect(await cache.get('nope')).toBeNull();
    redis.now = 31_000;
    expect(await cache.get('call:1')).toBeNull();
  });

  it('refuses a bad key, window or ttl before any call to Redis (fail closed)', async () => {
    const redis = new FakeRedis();
    const cache = new RedisCacheAdapter(redis);
    await expect(cache.incrementWithExpiry('', 60)).rejects.toThrow();
    await expect(cache.incrementWithExpiry('k', 0)).rejects.toThrow();
    await expect(cache.incrementWithExpiry('k', 1.5)).rejects.toThrow();
    await expect(cache.setIfAbsent('k', 'v', -1)).rejects.toThrow();
    await expect(cache.get('')).rejects.toThrow();
    expect(redis.calls).toEqual([]);
  });

  it('passes a client failure on to the caller without a value (never "0 calls, allow")', async () => {
    const down: RedisLike = {
      eval: async () => { throw new Error('ECONNREFUSED'); },
      set: async () => { throw new Error('ECONNREFUSED'); },
      get: async () => { throw new Error('ECONNREFUSED'); },
    };
    const cache = new RedisCacheAdapter(down);
    await expect(cache.incrementWithExpiry('k', 60)).rejects.toThrow();
    await expect(cache.setIfAbsent('k', 'v', 60)).rejects.toThrow();
    await expect(cache.get('k')).rejects.toThrow();
  });

  it('refuses an answer that is not a count (a bad script result is not read as 0)', async () => {
    const odd: RedisLike = { eval: async () => 'x', set: async () => 'OK', get: async () => null };
    await expect(new RedisCacheAdapter(odd).incrementWithExpiry('k', 60)).rejects.toThrow();
  });
});
