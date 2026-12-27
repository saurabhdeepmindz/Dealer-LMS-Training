/**
 * @file    concurrency-cap.service.spec.ts
 * @module  Messaging
 * @story   US-PLT01-016
 * @subtask ST-PLT01-016-BE-06
 * @tc      TC-PLT01-016-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: no more than the stated number of calls to one destination run at the same time; a finished call
 * gives its place back.
 */
import { describe, expect, it } from 'vitest';
import { ConcurrencyCap } from './concurrency-cap.service.js';

describe('ConcurrencyCap', () => {
  /**
   * @tc TC-PLT01-016-S03
   * @ac AC-US-PLT01-016-03
   * @owasp A10 AC-SEC-PLT-62
   * Given an outside system that is slow, when the server calls it repeatedly, then the number of calls at once is capped.
   */
  it('TC-PLT01-016-S03 gives out the stated number of places and refuses the next one', () => {
    const cap = new ConcurrencyCap({ maxConcurrent: 2 });
    expect([cap.acquire('sms'), cap.acquire('sms'), cap.acquire('sms')]).toEqual([true, true, false]);
  });

  it('TC-PLT01-016-S03 gives a place back when a call ends, and the next call may take it', () => {
    const cap = new ConcurrencyCap({ maxConcurrent: 1 });
    expect(cap.acquire('sms')).toBe(true);
    expect(cap.acquire('sms')).toBe(false);
    cap.release('sms');
    expect(cap.acquire('sms')).toBe(true);
  });

  it('counts each destination on its own', () => {
    const cap = new ConcurrencyCap({ maxConcurrent: 1 });
    expect(cap.acquire('sms')).toBe(true);
    expect(cap.acquire('speech')).toBe(true);
    expect(cap.acquire('sms')).toBe(false);
  });

  it('never gives out more places by releasing too often', () => {
    const cap = new ConcurrencyCap({ maxConcurrent: 1 });
    cap.release('sms');
    cap.release('sms');
    expect([cap.acquire('sms'), cap.acquire('sms')]).toEqual([true, false]);
  });

  it('forgets a destination whose calls have all ended, so the table does not grow', () => {
    const cap = new ConcurrencyCap({ maxConcurrent: 1 });
    cap.acquire('sms');
    cap.release('sms');
    expect(cap.inFlight('sms')).toBe(0);
    expect(cap.size()).toBe(0);
  });

  it('refuses a cap that is not a whole number from 1', () => {
    for (const bad of [0, -1, 1.5, Number.NaN, undefined as never]) {
      expect(() => new ConcurrencyCap({ maxConcurrent: bad })).toThrow(/ConcurrencyCap/);
    }
  });
});
