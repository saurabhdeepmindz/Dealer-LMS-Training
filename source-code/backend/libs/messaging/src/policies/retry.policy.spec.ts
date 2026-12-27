/**
 * @file    retry.policy.spec.ts
 * @module  Messaging
 * @story   US-PLT01-016
 * @subtask ST-PLT01-016-BE-04
 * @tc      TC-PLT01-016-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: retries wait longer each time, never longer than the largest wait, and stop after the stated
 * number of attempts.
 */
import { describe, expect, it } from 'vitest';
import { RetryPolicy } from './retry.policy.js';

const SETTINGS = { maxAttempts: 8, baseDelayMs: 100, maxDelayMs: 1000 };

describe('RetryPolicy', () => {
  /**
   * @tc TC-PLT01-016-S03
   * @ac AC-US-PLT01-016-03
   * @owasp A10 AC-SEC-PLT-62
   * Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer each
   * time and stop after a stated number.
   */
  it('TC-PLT01-016-S03 waits longer each time (doubling) up to the largest wait', () => {
    const p = new RetryPolicy(SETTINGS);
    expect([1, 2, 3, 4, 5, 6, 7].map((n) => p.nextDelay(n))).toEqual([100, 200, 400, 800, 1000, 1000, 1000]);
  });

  it('TC-PLT01-016-S03 never waits less than the time before it', () => {
    const p = new RetryPolicy({ maxAttempts: 40, baseDelayMs: 3, maxDelayMs: 100000 });
    const waits = Array.from({ length: 39 }, (_, i) => p.nextDelay(i + 1));
    for (let i = 1; i < waits.length; i++) expect(waits[i]).toBeGreaterThanOrEqual(waits[i - 1]);
    expect(Math.max(...waits)).toBeLessThanOrEqual(100000);
  });

  it('TC-PLT01-016-S03 stops after the stated number of attempts', () => {
    const p = new RetryPolicy({ maxAttempts: 3, baseDelayMs: 10, maxDelayMs: 100 });
    expect([1, 2, 3, 4].map((n) => p.canRetry(n))).toEqual([true, true, false, false]);
    expect(() => p.nextDelay(3)).toThrow(/RetryPolicy/);
  });

  it('one attempt means no retry at all', () => {
    const p = new RetryPolicy({ maxAttempts: 1, baseDelayMs: 10, maxDelayMs: 100 });
    expect(p.canRetry(1)).toBe(false);
  });

  it('refuses an attempt number that is not a whole number from 1', () => {
    const p = new RetryPolicy(SETTINGS);
    for (const bad of [0, -1, 1.5, Number.NaN, '2' as never, undefined as never]) {
      expect(p.canRetry(bad)).toBe(false);
      expect(() => p.nextDelay(bad)).toThrow(/RetryPolicy/);
    }
  });

  it('refuses settings that are not whole numbers from 1, or a first wait above the largest', () => {
    for (const bad of [
      { ...SETTINGS, maxAttempts: 0 }, { ...SETTINGS, baseDelayMs: -1 }, { ...SETTINGS, maxDelayMs: 1.5 },
      { ...SETTINGS, baseDelayMs: 2000 }, { ...SETTINGS, maxAttempts: Number.NaN },
    ]) {
      expect(() => new RetryPolicy(bad)).toThrow(/RetryPolicy/);
    }
  });

  it('holds no number of its own: the waits and the count come only from the settings given', () => {
    const a = new RetryPolicy({ maxAttempts: 2, baseDelayMs: 7, maxDelayMs: 9 });
    expect([a.nextDelay(1), a.canRetry(1), a.canRetry(2)]).toEqual([7, true, false]);
  });
});
