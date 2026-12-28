/**
 * @file    retry.policy.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-15
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: RetryPolicy works out the tries left from the tenant's limit and the attempts already used (no limit means unlimited retakes, K-D21; a limit gives limit minus used and never below 0), tells the wait left between tries when the tenant set one, and refuses a new attempt with TriesUsedException when a limit is set and reached.
 */
import { describe, expect, it } from 'vitest';
import { TriesUsedException } from '../errors/tries-used.exception.js';
import { RetryPolicy } from './retry.policy.js';

const policy = new RetryPolicy();

describe('RetryPolicy.triesLeft', () => {
  it('says unlimited when the tenant set no limit, whatever the number used', () => {
    expect(policy.triesLeft({ triesLimit: null, used: 0 })).toEqual({ unlimited: true, left: null, waitLeftSeconds: 0 });
    expect(policy.triesLeft({ triesLimit: null, used: 500 }).unlimited).toBe(true);
  });

  it('gives the limit minus the attempts used, at the limit, one below and one above', () => {
    expect(policy.triesLeft({ triesLimit: 3, used: 0 })).toMatchObject({ unlimited: false, left: 3 });
    expect(policy.triesLeft({ triesLimit: 3, used: 2 }).left).toBe(1);
    expect(policy.triesLeft({ triesLimit: 3, used: 3 }).left).toBe(0);
    expect(policy.triesLeft({ triesLimit: 3, used: 9 }).left).toBe(0);
  });

  it('gives no wait when the tenant set none, and the seconds left of the wait when it did', () => {
    expect(policy.triesLeft({ triesLimit: 3, used: 1, retryWaitMinutes: null, lastEndedAtMs: 1000, nowMs: 5000 }).waitLeftSeconds).toBe(0);
    const base = { triesLimit: null, used: 1, retryWaitMinutes: 10, lastEndedAtMs: 1_000_000 } as const;
    expect(policy.triesLeft({ ...base, nowMs: 1_000_000 + 60_000 }).waitLeftSeconds).toBe(540);
    expect(policy.triesLeft({ ...base, nowMs: 1_000_000 + 600_000 }).waitLeftSeconds).toBe(0);
    expect(policy.triesLeft({ ...base, nowMs: 1_000_000 + 900_000 }).waitLeftSeconds).toBe(0);
  });

  it('refuses a number used or a limit that cannot be real', () => {
    for (const bad of [{ triesLimit: 3, used: -1 }, { triesLimit: 3, used: 1.5 }, { triesLimit: 0, used: 0 }, { triesLimit: 2.5, used: 0 }, { triesLimit: -1, used: 0 }]) {
      expect(() => policy.triesLeft(bad), JSON.stringify(bad)).toThrow(RangeError);
    }
  });
});

describe('RetryPolicy.assertTriesLeft', () => {
  it('lets a new attempt start with no limit and when the used count is below the limit', () => {
    expect(() => policy.assertTriesLeft(null, 40)).not.toThrow();
    expect(() => policy.assertTriesLeft(3, 0)).not.toThrow();
    expect(() => policy.assertTriesLeft(3, 2)).not.toThrow();
  });

  it('refuses with TriesUsedException (409) when the limit is reached or passed', () => {
    for (const used of [3, 4, 50]) {
      let thrown: unknown;
      try { policy.assertTriesLeft(3, used); } catch (e) { thrown = e; }
      expect(thrown).toBeInstanceOf(TriesUsedException);
      expect((thrown as TriesUsedException).status).toBe(409);
    }
  });

  it('refuses a number used that cannot be real', () => {
    expect(() => policy.assertTriesLeft(3, -1)).toThrow(RangeError);
    expect(() => policy.assertTriesLeft(3, 0.5)).toThrow(RangeError);
  });
});
