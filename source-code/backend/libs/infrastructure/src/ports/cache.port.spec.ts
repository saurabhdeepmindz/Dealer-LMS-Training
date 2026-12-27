/**
 * @file    cache.port.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-BE-05
 * @tc      TC-PLT01-007-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the cache port is the one door for counters, replay records and breaker state;
 * callers ask for the port and never import the cache software. The port fixes the three calls
 * and what each must do (the adapter spec proves the real adapter keeps them).
 */
import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { CachePort } from './cache.port.js';

/** A reference implementation of the contract, used only to prove the port can be injected and used. */
class FakeCache extends CachePort {
  private readonly data = new Map<string, { value: string; expires: number }>();
  async incrementWithExpiry(key: string, windowSeconds: number): Promise<number> {
    const live = this.live(key);
    const count = live ? Number(live.value) + 1 : 1;
    this.data.set(key, { value: String(count), expires: live ? live.expires : Date.now() + windowSeconds * 1000 });
    return count;
  }
  async setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean> {
    if (this.live(key)) return false;
    this.data.set(key, { value, expires: Date.now() + ttlSeconds * 1000 });
    return true;
  }
  async get(key: string): Promise<string | null> {
    return this.live(key)?.value ?? null;
  }
  private live(key: string) {
    const e = this.data.get(key);
    return e && e.expires > Date.now() ? e : undefined;
  }
}

describe('CachePort', () => {
  it('is a class token: a consumer asks Nest for CachePort and gets whichever adapter is bound', async () => {
    const mod = await Test.createTestingModule({ providers: [{ provide: CachePort, useClass: FakeCache }] }).compile();
    const cache = mod.get(CachePort);
    expect(cache).toBeInstanceOf(CachePort);
    expect(cache).toBeInstanceOf(FakeCache);
  });

  it('counts calls in a window: 1, 2, 3 for the same key, separate counts for separate keys', async () => {
    const cache: CachePort = new FakeCache();
    expect(await cache.incrementWithExpiry('rule:a', 60)).toBe(1);
    expect(await cache.incrementWithExpiry('rule:a', 60)).toBe(2);
    expect(await cache.incrementWithExpiry('rule:a', 60)).toBe(3);
    expect(await cache.incrementWithExpiry('rule:b', 60)).toBe(1);
  });

  it('records a value once: setIfAbsent is true the first time and false after (replay guard)', async () => {
    const cache: CachePort = new FakeCache();
    expect(await cache.setIfAbsent('call:1', 'seen', 60)).toBe(true);
    expect(await cache.setIfAbsent('call:1', 'again', 60)).toBe(false);
    expect(await cache.get('call:1')).toBe('seen');
  });

  it('returns null for a key that is not there', async () => {
    const cache: CachePort = new FakeCache();
    expect(await cache.get('missing')).toBeNull();
  });

  it('fails closed when no adapter is bound: every call of the bare port rejects, none returns a value', async () => {
    const bare = new CachePort();
    await expect(bare.incrementWithExpiry('k', 60)).rejects.toThrow(/no adapter/i);
    await expect(bare.setIfAbsent('k', 'v', 60)).rejects.toThrow(/no adapter/i);
    await expect(bare.get('k')).rejects.toThrow(/no adapter/i);
  });

  it('declares no cache-software type in its file (callers never import the cache software)', async () => {
    const { readFileSync } = await import('node:fs');
    const src = readFileSync(new URL('./cache.port.ts', import.meta.url), 'utf8');
    expect(src).not.toMatch(/from\s+['"](ioredis|redis|@redis)/);
  });
});
