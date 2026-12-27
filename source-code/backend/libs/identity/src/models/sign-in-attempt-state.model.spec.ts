/**
 * @file    sign-in-attempt-state.model.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-03
 * @tc      TC-PLT01-009-S01
 * @ac      AC-US-PLT01-009-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the model of the failed sign-in count of one account keeps only valid values, and says when the account is locked.
 */
import { describe, expect, it } from 'vitest';
import { SignInAttemptState } from './sign-in-attempt-state.model.js';

const row = { tenant_id: 't1', account_id: 'a1', failed_count: 2, last_failed_at: '2026-12-27T10:00:00.000Z', locked_until: null as string | null };

describe('SignInAttemptState.from', () => {
  it('builds a model from a valid row', () => {
    const s = SignInAttemptState.from(row);
    expect(s.tenant_id).toBe('t1');
    expect(s.account_id).toBe('a1');
    expect(s.failed_count).toBe(2);
    expect(s.locked_until).toBeNull();
  });

  it('refuses a missing tenant or account', () => {
    expect(() => SignInAttemptState.from({ ...row, tenant_id: '' })).toThrow(/missing or invalid/);
    expect(() => SignInAttemptState.from({ ...row, account_id: ' ' })).toThrow(/missing or invalid/);
  });

  it('refuses a count that is negative, not a whole number or not a number', () => {
    for (const bad of [-1, 1.5, Number.NaN, '3' as unknown as number]) expect(() => SignInAttemptState.from({ ...row, failed_count: bad })).toThrow(/count/);
  });

  it('refuses a date that is not a date', () => {
    expect(() => SignInAttemptState.from({ ...row, last_failed_at: 'yesterday' })).toThrow(/date/);
    expect(() => SignInAttemptState.from({ ...row, locked_until: 'soon' })).toThrow(/date/);
  });

  it('keeps null dates as null', () => {
    const s = SignInAttemptState.from({ ...row, last_failed_at: null });
    expect(s.last_failed_at).toBeNull();
  });
});

describe('SignInAttemptState.isLockedAt', () => {
  const until = '2026-12-27T10:30:00.000Z';
  it('is locked before the lock time ends, and free from that moment on', () => {
    const s = SignInAttemptState.from({ ...row, locked_until: until });
    expect(s.isLockedAt(Date.parse(until) - 1)).toBe(true);
    expect(s.isLockedAt(Date.parse(until))).toBe(false);
    expect(s.isLockedAt(Date.parse(until) + 1)).toBe(false);
  });

  it('is never locked when there is no lock time', () => {
    expect(SignInAttemptState.from(row).isLockedAt(0)).toBe(false);
  });
});

describe('SignInAttemptState.empty', () => {
  it('starts an account with no failure and no lock', () => {
    const s = SignInAttemptState.empty('t1', 'a1');
    expect(s.failed_count).toBe(0);
    expect(s.last_failed_at).toBeNull();
    expect(s.locked_until).toBeNull();
  });
});
