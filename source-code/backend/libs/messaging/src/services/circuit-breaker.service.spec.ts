/**
 * @file    circuit-breaker.service.spec.ts
 * @module  Messaging
 * @story   US-PLT01-016
 * @subtask ST-PLT01-016-BE-05
 * @tc      TC-PLT01-016-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: after the stated number of failures in a row the breaker stops further calls for the stated time,
 * then lets one trial call through; a success closes it, a failure opens it again.
 */
import { describe, expect, it } from 'vitest';
import { CircuitBreaker } from './circuit-breaker.service.js';

const make = (failureThreshold = 3, openSeconds = 30) => {
  const clock = { ms: 1_000_000 };
  return { breaker: new CircuitBreaker({ failureThreshold, openSeconds }, () => clock.ms), clock };
};
const fail = (b: CircuitBreaker, key: string, times: number): void => {
  for (let i = 0; i < times; i++) {
    expect(b.allow(key)).toBe(true);
    b.recordFailure(key);
  }
};

describe('CircuitBreaker', () => {
  /**
   * @tc TC-PLT01-016-S03
   * @ac AC-US-PLT01-016-03
   * @owasp A10 AC-SEC-PLT-62
   * Given an outside system that fails or is slow, when the server calls it repeatedly, then a breaker stops further
   * calls for a stated time.
   */
  it('TC-PLT01-016-S03 lets calls through until the stated number of failures in a row, then stops them', () => {
    const { breaker } = make(3, 30);
    fail(breaker, 'sms', 2);
    expect(breaker.allow('sms')).toBe(true);
    breaker.recordFailure('sms');
    expect(breaker.allow('sms')).toBe(false);
    expect(breaker.allow('sms')).toBe(false);
  });

  it('TC-PLT01-016-S03 keeps stopping calls for the stated time and then lets exactly one trial through', () => {
    const { breaker, clock } = make(2, 30);
    fail(breaker, 'sms', 2);
    clock.ms += 29_999;
    expect(breaker.allow('sms')).toBe(false);
    clock.ms += 1;
    expect(breaker.allow('sms')).toBe(true);
    expect(breaker.allow('sms')).toBe(false);
  });

  it('TC-PLT01-016-S03 closes after a successful trial and counts failures from zero again', () => {
    const { breaker, clock } = make(2, 30);
    fail(breaker, 'sms', 2);
    clock.ms += 30_000;
    expect(breaker.allow('sms')).toBe(true);
    breaker.recordSuccess('sms');
    expect(breaker.allow('sms')).toBe(true);
    breaker.recordFailure('sms');
    expect(breaker.allow('sms')).toBe(true);
  });

  it('TC-PLT01-016-S03 opens again for the full time after a failed trial', () => {
    const { breaker, clock } = make(2, 30);
    fail(breaker, 'sms', 2);
    clock.ms += 30_000;
    expect(breaker.allow('sms')).toBe(true);
    breaker.recordFailure('sms');
    clock.ms += 29_000;
    expect(breaker.allow('sms')).toBe(false);
    clock.ms += 1_000;
    expect(breaker.allow('sms')).toBe(true);
  });

  it('counts only failures in a row: a success in between starts the count again', () => {
    const { breaker } = make(3, 30);
    fail(breaker, 'sms', 2);
    breaker.recordSuccess('sms');
    fail(breaker, 'sms', 2);
    expect(breaker.allow('sms')).toBe(true);
  });

  it('keeps one breaker for each destination: a failing one does not stop another', () => {
    const { breaker } = make(2, 30);
    fail(breaker, 'sms', 2);
    expect(breaker.allow('sms')).toBe(false);
    expect(breaker.allow('speech')).toBe(true);
  });

  it('ignores a result that arrives for a destination that has no state, and never goes below zero failures', () => {
    const { breaker } = make(2, 30);
    breaker.recordSuccess('never-called');
    expect(breaker.allow('never-called')).toBe(true);
  });

  it('refuses settings that are not whole numbers from 1', () => {
    for (const bad of [{ failureThreshold: 0, openSeconds: 30 }, { failureThreshold: 3, openSeconds: -1 }, { failureThreshold: 1.5, openSeconds: 30 }, { failureThreshold: 3, openSeconds: Number.NaN }]) {
      expect(() => new CircuitBreaker(bad)).toThrow(/CircuitBreaker/);
    }
  });

  it('uses the real clock when none is given', () => {
    const b = new CircuitBreaker({ failureThreshold: 1, openSeconds: 3600 });
    b.allow('x');
    b.recordFailure('x');
    expect(b.allow('x')).toBe(false);
  });
});

describe('CircuitBreaker: a lost trial', () => {
  it('gives up a trial that never reports after the same time, and lets another trial go', () => {
    const { breaker, clock } = make(2, 30);
    fail(breaker, 'sms', 2);
    clock.ms += 30_000;
    expect(breaker.allow('sms')).toBe(true);
    clock.ms += 29_000;
    expect(breaker.allow('sms')).toBe(false);
    clock.ms += 1_000;
    expect(breaker.allow('sms')).toBe(true);
  });
});
