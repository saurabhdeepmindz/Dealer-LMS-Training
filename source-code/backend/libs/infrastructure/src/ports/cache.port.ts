/**
 * @file    cache.port.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/ports/cache.port.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-007-BE-05
 * @story   US-PLT01-007
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CachePort: incrementWithExpiry, setIfAbsent, get. Limits and fail-closed checks. In plain words: Counters, replay records and breaker state use it; never import the cache software.
 */

/**
 * CachePort: incrementWithExpiry, setIfAbsent, get. Limits and fail-closed checks.
 * In plain words: Counters, replay records and breaker state use it; never import the cache software.
 * A class token (Nest binds an adapter to it). The bare class is not usable: each call rejects, so a
 * missing binding can never look like "nothing counted, allow".
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-BE-05
 * @story    US-PLT01-007
 * @subtask  ST-PLT01-007-BE-05
 * @contract none
 * @ac       AC-US-PLT01-007-01
 * @dependencies none (framework only)
 */
export class CachePort {
  /**
   * CachePort.incrementWithExpiry: adds one to the counter of `key` and returns the new count.
   * In plain words: the first call of a window starts the count at 1 and sets the expiry; later calls
   * in the window do not move the expiry (fixed window). Must be atomic in the adapter.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-05
   * @contract none
   * @ac       AC-US-PLT01-007-01
   */
  incrementWithExpiry(_key: string, _windowSeconds: number): Promise<number> {
    return CachePort.unbound();
  }

  /**
   * CachePort.setIfAbsent: stores `value` for `ttlSeconds` only when the key is free; true when it was stored.
   * In plain words: the one-time record used by replay checks and breaker state.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-05
   * @contract none
   * @ac       AC-US-PLT01-007-01
   */
  setIfAbsent(_key: string, _value: string, _ttlSeconds: number): Promise<boolean> {
    return CachePort.unbound();
  }

  /**
   * CachePort.get: the stored text of `key`, or null when it is absent or expired.
   * In plain words: reads a record written by setIfAbsent.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-05
   * @contract none
   * @ac       AC-US-PLT01-007-01
   */
  get(_key: string): Promise<string | null> {
    return CachePort.unbound();
  }

  /**
   * CachePort.delete: removes `key`; a key that is absent is not an error.
   * In plain words: clears a mark set by setIfAbsent, or starts a counter again.
   *
   * @story    US-CUS04-003
   * @subtask  ST-CUS04-003-BE-06
   * @contract none
   * @ac       AC-US-CUS04-003-02
   */
  delete(_key: string): Promise<void> {
    return CachePort.unbound();
  }

  private static unbound(): Promise<never> {
    return Promise.reject(new Error('CachePort: no adapter bound'));
  }
}
