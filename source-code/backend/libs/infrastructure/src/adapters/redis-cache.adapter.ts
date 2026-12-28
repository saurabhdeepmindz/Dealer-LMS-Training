/**
 * @file    redis-cache.adapter.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/adapters/redis-cache.adapter.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-007-BE-06
 * @story   US-PLT01-007
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RedisCacheAdapter: incrementWithExpiry, setIfAbsent, get. Limits and fail-closed checks. In plain words: Helps the platform keep this promise: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error.
 */

import { CachePort } from '../ports/cache.port.js';

/**
 * The few Redis calls the adapter needs (ioredis-style). The client package is not a dependency of the
 * project yet; the app wiring passes a real client that has these three methods.
 */
export interface RedisLike {
  eval(script: string, numKeys: number, ...args: (string | number)[]): Promise<unknown>;
  set(key: string, value: string, mode: 'EX', ttlSeconds: number, flag: 'NX'): Promise<'OK' | null>;
  get(key: string): Promise<string | null>;
  del?(key: string): Promise<unknown>;
}

/** One atomic script: add one; only the first call of a window sets the expiry (fixed window). */
export const INCREMENT_SCRIPT =
  "local c = redis.call('INCR', KEYS[1]) if c == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end return c";

/**
 * RedisCacheAdapter: incrementWithExpiry, setIfAbsent, get. Limits and fail-closed checks.
 * In plain words: Helps the platform keep this promise: Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error.
 * Inputs are checked before any call; a client failure reaches the caller as an error, never as a value.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-BE-06
 * @story    US-PLT01-007
 * @subtask  ST-PLT01-007-BE-06
 * @contract none
 * @ac       AC-US-PLT01-007-01
 * @dependencies CachePort, a Redis-style client (RedisLike)
 */
export class RedisCacheAdapter extends CachePort {
  constructor(private readonly redis: RedisLike) {
    super();
  }

  /**
   * RedisCacheAdapter.incrementWithExpiry: atomic add-one with the window set by the first call.
   * In plain words: runs INCR and EXPIRE as one script so two requests cannot both see "first".
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-06
   * @contract none
   * @ac       AC-US-PLT01-007-01
   */
  override async incrementWithExpiry(key: string, windowSeconds: number): Promise<number> {
    RedisCacheAdapter.assertKey(key);
    RedisCacheAdapter.assertSeconds(windowSeconds);
    const count = await this.redis.eval(INCREMENT_SCRIPT, 1, key, windowSeconds);
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 1) {
      throw new Error('RedisCacheAdapter: the counter did not answer with a count');
    }
    return count;
  }

  /**
   * RedisCacheAdapter.setIfAbsent: SET with NX and EX in one call; true when it was stored.
   * In plain words: the one-time record for replay checks and breaker state.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-06
   * @contract none
   * @ac       AC-US-PLT01-007-01
   */
  override async setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean> {
    RedisCacheAdapter.assertKey(key);
    RedisCacheAdapter.assertSeconds(ttlSeconds);
    return (await this.redis.set(key, value, 'EX', ttlSeconds, 'NX')) === 'OK';
  }

  /**
   * RedisCacheAdapter.get: the stored text, or null when absent or expired.
   * In plain words: reads a record written by setIfAbsent.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-06
   * @contract none
   * @ac       AC-US-PLT01-007-01
   */
  override async get(key: string): Promise<string | null> {
    RedisCacheAdapter.assertKey(key);
    return this.redis.get(key);
  }

  /**
   * RedisCacheAdapter.delete: DEL of one key. A client without it is an error, never a silent success.
   *
   * @story    US-CUS04-003
   * @subtask  ST-CUS04-003-BE-06
   * @contract none
   * @ac       AC-US-CUS04-003-02
   */
  override async delete(key: string): Promise<void> {
    RedisCacheAdapter.assertKey(key);
    if (!this.redis.del) throw new Error('RedisCacheAdapter: the client cannot delete');
    await this.redis.del(key);
  }

  private static assertKey(key: unknown): void {
    if (typeof key !== 'string' || key === '') throw new Error('RedisCacheAdapter: the key must be a non-empty text');
  }

  private static assertSeconds(seconds: unknown): void {
    if (typeof seconds !== 'number' || !Number.isInteger(seconds) || seconds < 1) {
      throw new Error('RedisCacheAdapter: the time must be a positive whole number of seconds');
    }
  }
}
