/**
 * @file    later-wins.policy.spec.ts
 * @module  Learning
 * @story   US-CUS02-005
 * @subtask ST-CUS02-005-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: when two screens of the same customer save the same lesson, the later saved result is kept, a lesson already done never goes back to started or
 * skipped, an equal time keeps the incoming save, and a bad input is refused. Each rule is tested at its limit, one below and one above.
 */
import { describe, expect, it } from 'vitest';
import { LaterWinsPolicy } from './later-wins.policy.js';

const T = (s: number) => new Date(Date.parse('2026-12-27T10:00:00.000Z') + s * 1000).toISOString();
const stored = (state: 'seen' | 'skipped' | 'done', tip: number, at: number) => ({ state, tip_index: tip, saved_at: T(at) });
const incoming = (state: 'seen' | 'skipped' | 'done', tip: number, at: number) => ({ state, tipIndex: tip, savedAt: T(at) });
const policy = new LaterWinsPolicy();

describe('LaterWinsPolicy.resolve', () => {
  it('step 1 with nothing stored the incoming save is kept', () => {
    expect(policy.resolve(undefined, incoming('seen', 2, 5))).toEqual(incoming('seen', 2, 5));
  });
  it('step 2 the later saved result wins: one second later wins, one second earlier does not, the same second keeps the incoming save', () => {
    expect(policy.resolve(stored('seen', 1, 10), incoming('seen', 2, 11))).toEqual(incoming('seen', 2, 11));
    expect(policy.resolve(stored('seen', 3, 10), incoming('seen', 2, 9))).toEqual(incoming('seen', 3, 10));
    expect(policy.resolve(stored('seen', 3, 10), incoming('seen', 2, 10))).toEqual(incoming('seen', 2, 10));
  });
  it('step 2 a later save with the state skipped replaces a stored seen (the tip rules of the owner epic come after this rule)', () => {
    expect(policy.resolve(stored('seen', 1, 10), incoming('skipped', 1, 12)).state).toBe('skipped');
  });
  it('step 2 a lesson already done never goes back: a later seen or skipped leaves it done', () => {
    for (const state of ['seen', 'skipped'] as const) {
      expect(policy.resolve(stored('done', 5, 10), incoming(state, 1, 99))).toEqual({ state: 'done', tipIndex: 5, savedAt: T(10) });
    }
  });
  it('step 2 a done save that arrives with an earlier time still wins over a stored seen (progress is never lost)', () => {
    expect(policy.resolve(stored('seen', 2, 20), incoming('done', 4, 15))).toEqual({ state: 'done', tipIndex: 4, savedAt: T(15) });
  });
  it('step 2 two done saves: the later one is kept', () => {
    expect(policy.resolve(stored('done', 4, 10), incoming('done', 4, 12))).toEqual(incoming('done', 4, 12));
    expect(policy.resolve(stored('done', 4, 10), incoming('done', 5, 8))).toEqual({ state: 'done', tipIndex: 4, savedAt: T(10) });
  });
  it('step 3 gives the row to keep and changes neither input', () => {
    const s = stored('seen', 1, 10); const i = incoming('seen', 2, 11);
    const before = JSON.stringify([s, i]);
    policy.resolve(s, i);
    expect(JSON.stringify([s, i])).toBe(before);
  });
  it('refuses an incoming save with an unknown state, a tip index that is not a whole number from 0, or a date that is not a date', () => {
    expect(() => policy.resolve(undefined, { state: 'started' as never, tipIndex: 0, savedAt: T(1) })).toThrow(/state/);
    expect(() => policy.resolve(undefined, incoming('seen', -1, 1))).toThrow(/tip/);
    expect(() => policy.resolve(undefined, incoming('seen', 1.5, 1))).toThrow(/tip/);
    expect(() => policy.resolve(undefined, { state: 'seen', tipIndex: 0, savedAt: 'not a date' })).toThrow(/date/);
  });
  it('refuses a stored row whose state or date is not valid, so a damaged row is never written back', () => {
    expect(() => policy.resolve({ state: 'x' as never, tip_index: 0, saved_at: T(1) }, incoming('seen', 0, 2))).toThrow(/stored/);
    expect(() => policy.resolve({ state: 'seen', tip_index: 0, saved_at: 'bad' }, incoming('seen', 0, 2))).toThrow(/stored/);
  });
});
