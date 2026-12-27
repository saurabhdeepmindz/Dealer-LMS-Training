/**
 * @file    audit-entry.model.spec.ts
 * @module  Audit
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-06
 * @tc      TC-PLT01-012-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: an audit entry always says who, what, when and with what result, in one tenant, linked to the one before it.
 */
import { describe, expect, it } from 'vitest';
import { AuditEntry } from './audit-entry.model.js';

const row = {
  id: 'a-1', tenant_id: 't-1', unit_id: null, kind: 'action', actor_id: 'u-1', what: 'changed price list', result: 'applied',
  occurred_at: '2026-12-27T10:00:00.000Z', prev_hash: '0'.repeat(64), hash: 'a'.repeat(64),
} as const;

describe('AuditEntry.from', () => {
  it('makes an entry from a row', () => {
    const e = AuditEntry.from(row);
    expect(e.actor_id).toBe('u-1');
    expect(AuditEntry.tableName).toBe('audit_entry');
  });

  it('accepts every kind and result of the LLD', () => {
    for (const kind of ['action', 'refusal', 'sign-in', 'session-end', 'privilege'] as const) expect(() => AuditEntry.from({ ...row, kind })).not.toThrow();
    for (const result of ['applied', 'refused', 'success', 'failure'] as const) expect(() => AuditEntry.from({ ...row, result })).not.toThrow();
  });

  it('keeps a unit when there is one', () => {
    expect(AuditEntry.from({ ...row, unit_id: 'unit-9' }).unit_id).toBe('unit-9');
  });

  it('refuses a missing who, what, tenant or id, an unknown kind or result, a bad date or a hash that is not 64 hex characters', () => {
    for (const k of ['id', 'tenant_id', 'actor_id', 'what'] as const) expect(() => AuditEntry.from({ ...row, [k]: '' })).toThrow();
    expect(() => AuditEntry.from({ ...row, kind: 'login' as never })).toThrow(/kind/);
    expect(() => AuditEntry.from({ ...row, result: 'ok' as never })).toThrow(/result/);
    expect(() => AuditEntry.from({ ...row, occurred_at: 'soon' })).toThrow(/date/);
    expect(() => AuditEntry.from({ ...row, hash: 'abc' })).toThrow(/hash/);
    expect(() => AuditEntry.from({ ...row, prev_hash: 'ZZ'.repeat(32) })).toThrow(/hash/);
  });

  it('is frozen, so an entry in memory cannot be edited after it is made', () => {
    const e = AuditEntry.from(row);
    expect(Object.isFrozen(e)).toBe(true);
    expect(() => { (e as { what: string }).what = 'other'; }).toThrow();
  });
});
