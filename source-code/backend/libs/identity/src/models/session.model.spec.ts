/**
 * @file    session.model.spec.ts
 * @module  Identity
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-05
 * @tc      TC-PLT01-010-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a session row knows when it is idle too long or too old; the refresh hash never leaves it in JSON.
 */
import { describe, expect, it } from 'vitest';
import { Session } from './session.model.js';

const row = {
  id: 's-1', tenant_id: 't-1', owner_id: 'u-1', family_id: 'f-1', refresh_hash: 'a'.repeat(64), status: 'active',
  issued_at: '2026-12-27T10:00:00.000Z', last_seen_at: '2026-12-27T10:05:00.000Z', absolute_expires_at: '2026-12-27T18:00:00.000Z', ended_reason: null,
} as const;
const at = (iso: string) => Date.parse(iso);

describe('Session.from', () => {
  it('makes a session from a row', () => {
    const s = Session.from(row);
    expect(s.family_id).toBe('f-1');
    expect(Session.tableName).toBe('session');
  });

  it('refuses a missing text field, an unknown status, a refresh value that is not a 64 hex hash, or a bad date', () => {
    for (const k of ['id', 'tenant_id', 'owner_id', 'family_id'] as const) expect(() => Session.from({ ...row, [k]: '' })).toThrow();
    expect(() => Session.from({ ...row, status: 'open' as never })).toThrow(/status/);
    expect(() => Session.from({ ...row, refresh_hash: 'plain-refresh-value' })).toThrow(/hash/);
    for (const k of ['issued_at', 'last_seen_at', 'absolute_expires_at'] as const) expect(() => Session.from({ ...row, [k]: 'later' })).toThrow();
  });

  it('refuses an ended session (revoked) that has no reason', () => {
    expect(() => Session.from({ ...row, status: 'revoked', ended_reason: null })).toThrow(/reason/);
    expect(Session.from({ ...row, status: 'revoked', ended_reason: 'sign-out' }).ended_reason).toBe('sign-out');
  });
});

describe('Session limits', () => {
  const s = Session.from(row);
  const limits = { idleSeconds: 900, absoluteSeconds: 28800 };

  it('is fine inside both limits', () => {
    expect(s.expiryReason(at('2026-12-27T10:10:00.000Z'), limits)).toBeUndefined();
  });

  it('is idle-expired once the last seen time is older than the idle limit (exactly at the limit is still fine)', () => {
    expect(s.expiryReason(at('2026-12-27T10:20:00.000Z'), limits)).toBeUndefined();
    expect(s.expiryReason(at('2026-12-27T10:20:00.001Z'), limits)).toBe('idle');
  });

  it('is absolute-expired at and after the absolute time, even if just used', () => {
    const busy = Session.from({ ...row, last_seen_at: '2026-12-27T17:59:59.000Z' });
    expect(busy.expiryReason(at('2026-12-27T17:59:59.500Z'), limits)).toBeUndefined();
    expect(busy.expiryReason(at('2026-12-27T18:00:00.000Z'), limits)).toBe('absolute');
  });

  it('reports absolute before idle when both have passed', () => {
    expect(s.expiryReason(at('2026-12-28T10:00:00.000Z'), limits)).toBe('absolute');
  });

  it('is the same at 23:00 local time on a day edge (all times are UTC instants, no local date maths)', () => {
    const late = Session.from({ ...row, issued_at: '2026-12-27T22:50:00.000Z', last_seen_at: '2026-12-27T22:59:00.000Z', absolute_expires_at: '2026-12-28T06:50:00.000Z' });
    expect(late.expiryReason(at('2026-12-27T23:05:00.000Z'), limits)).toBeUndefined();
    expect(late.expiryReason(at('2026-12-27T23:15:00.001Z'), limits)).toBe('idle');
  });

  it('only an active session is usable', () => {
    expect(s.isActive()).toBe(true);
    expect(Session.from({ ...row, status: 'used' }).isActive()).toBe(false);
    expect(Session.from({ ...row, status: 'revoked', ended_reason: 'x' }).isActive()).toBe(false);
  });
});

describe('Session JSON', () => {
  it('leaves the refresh hash out', () => {
    expect(JSON.stringify(Session.from(row))).not.toContain('a'.repeat(64));
    expect(Session.from(row).toSafeView()).not.toHaveProperty('refresh_hash');
  });
});
