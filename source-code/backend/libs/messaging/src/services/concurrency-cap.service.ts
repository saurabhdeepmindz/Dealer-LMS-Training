/**
 * @file    concurrency-cap.service.ts
 * @module  Messaging
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/concurrency-cap.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-016-BE-06
 * @story   US-PLT01-016
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ConcurrencyCap: acquire, release. Outside calls: allowed addresses, time-outs, retries, breaker. In plain words: Used by the client.
 */

/** The setting of the cap, read by the caller from SecurityConfig.retry() (never written in this file). */
export interface CapSettings {
  readonly maxConcurrent: number;
}

/**
 * ConcurrencyCap: acquire, release. Outside calls: allowed addresses, time-outs, retries, breaker.
 * In plain words: no more than the stated number of calls to one destination run at once. `acquire` says yes or no
 * at once (it never waits); the caller gives the place back with `release` when the call ends, whatever the result.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-016 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-016-BE-06
 * @story    US-PLT01-016
 * @subtask  ST-PLT01-016-BE-06
 * @contract none
 * @ac       AC-US-PLT01-016-03
 * @owasp A10 AC-SEC-PLT-62
 * @dependencies none (framework only)
 */
export class ConcurrencyCap {
  private readonly running = new Map<string, number>();

  constructor(private readonly settings: CapSettings) {
    const max = settings?.maxConcurrent;
    if (typeof max !== 'number' || !Number.isInteger(max) || max < 1) {
      throw new Error('ConcurrencyCap: maxConcurrent must be a whole number from 1');
    }
  }

  /**
   * ConcurrencyCap.acquire: takes a place for a call to the destination; false when all places are taken.
   *
   * @story    US-PLT01-016
   * @subtask  ST-PLT01-016-BE-06
   * @contract none
   * @ac       AC-US-PLT01-016-03
   */
  acquire(key: string): boolean {
    const n = this.inFlight(key);
    if (n >= this.settings.maxConcurrent) return false;
    this.running.set(key, n + 1);
    return true;
  }

  /** Gives a place back; releasing more often than acquiring changes nothing. */
  release(key: string): void {
    const n = this.inFlight(key);
    if (n <= 1) this.running.delete(key);
    else this.running.set(key, n - 1);
  }

  /** How many calls to the destination run now. */
  inFlight(key: string): number {
    return this.running.get(key) ?? 0;
  }

  /** How many destinations have a call running (the table holds nothing else). */
  size(): number {
    return this.running.size;
  }
}
