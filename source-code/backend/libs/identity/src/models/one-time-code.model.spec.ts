/**
 * @file    one-time-code.model.spec.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the code record keeps its columns, holds only the keyed hash, refuses any other column, an unknown status or a bad number or date, and says when it can still be used.
 */
import { describe, expect, it } from 'vitest';
import { OneTimeCode } from './one-time-code.model.js';

const row = (over: Record<string, unknown> = {}) => ({
  id: 'o1', tenant_id: 't1', registration_id: 'r1', code_hash: 'h'.repeat(64), issued_at: '2026-12-27T10:00:00.000Z', expires_at: '2026-12-27T10:05:00.000Z', tries: 0, locked_until: null, status: 'issued', ...over,
}) as never;
const AT = Date.parse('2026-12-27T10:01:00.000Z');

describe('OneTimeCode', () => {
  it('keeps the nine columns of the table', () => {
    const c = OneTimeCode.from(row());
    expect(Object.keys(c)).toEqual(expect.arrayContaining(['id', 'tenant_id', 'registration_id', 'code_hash', 'issued_at', 'expires_at', 'tries', 'locked_until', 'status']));
    expect(OneTimeCode.tableName).toBe('one_time_code');
  });

  it('accepts each status', () => {
    for (const status of ['issued', 'used', 'superseded', 'expired', 'locked', 'unsent']) expect(OneTimeCode.from(row({ status })).status).toBe(status);
  });

  it('refuses a column that would hold the code itself, or any other column', () => {
    for (const extra of [{ code: '123456' }, { otp: '123456' }, { plain_code: '1' }, { mobile: '9876543210' }]) expect(() => OneTimeCode.from(row(extra))).toThrow(/not part of a code record/);
  });

  it('refuses a missing value, an unknown status, a bad number of tries and a bad date', () => {
    for (const f of ['id', 'tenant_id', 'registration_id', 'code_hash']) expect(() => OneTimeCode.from(row({ [f]: '' }))).toThrow(new RegExp(f));
    expect(() => OneTimeCode.from(row({ status: 'done' }))).toThrow(/status/);
    for (const tries of [-1, 1.5, '2', null]) expect(() => OneTimeCode.from(row({ tries }))).toThrow(/tries/);
    expect(() => OneTimeCode.from(row({ issued_at: 'x' }))).toThrow(/issued_at/);
    expect(() => OneTimeCode.from(row({ expires_at: 'x' }))).toThrow(/expires_at/);
    expect(() => OneTimeCode.from(row({ locked_until: 'x' }))).toThrow(/locked_until/);
    expect(() => OneTimeCode.from(null as never)).toThrow(/missing/);
  });

  it('isOpen: true only while issued, before it expires and not locked', () => {
    expect(OneTimeCode.from(row()).isOpen(AT)).toBe(true);
    expect(OneTimeCode.from(row()).isOpen(Date.parse('2026-12-27T10:05:00.000Z'))).toBe(false);
    expect(OneTimeCode.from(row()).isOpen(Date.parse('2026-12-27T10:04:59.999Z'))).toBe(true);
    for (const status of ['used', 'superseded', 'expired', 'locked', 'unsent']) expect(OneTimeCode.from(row({ status })).isOpen(AT)).toBe(false);
    expect(OneTimeCode.from(row({ locked_until: '2026-12-27T10:30:00.000Z' })).isOpen(AT)).toBe(false);
    expect(OneTimeCode.from(row({ locked_until: '2026-12-27T09:30:00.000Z' })).isOpen(AT)).toBe(true);
  });

  it('is read inside one tenant (BaseModel.forTenant)', () => {
    expect(typeof OneTimeCode.forTenant).toBe('function');
  });
});
