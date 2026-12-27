/**
 * @file    outbox-entry.model.spec.ts
 * @module  Database
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-03
 * @tc      TC-PLT01-006-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: one effect that must happen after a commit (clear a cache, revoke a session, send mail), kept in the outbox.
 */
import { describe, expect, it } from 'vitest';
import { BaseModel } from './base.model.js';
import { OutboxEntry } from './outbox-entry.model.js';

const row = { id: 'o-1', tenant_id: 't-1', effect: 'session.revoke', payload: { sessionId: 's-1' }, status: 'new' as const, attempts: 0, next_attempt_at: '2026-12-27T10:00:00.000Z', created_at: '2026-12-27T10:00:00.000Z' };

describe('OutboxEntry', () => {
  it('is a tenant-owned model of the table outbox_entry', () => {
    expect(OutboxEntry.prototype).toBeInstanceOf(BaseModel);
    expect(OutboxEntry.tableName).toBe('outbox_entry');
  });

  it('is made from a row and keeps every column', () => {
    expect(OutboxEntry.from(row)).toMatchObject(row);
  });

  it('knows the three statuses new, done and failed', () => {
    expect(OutboxEntry.statuses).toEqual(['new', 'done', 'failed']);
  });

  it('refuses a bad row: no effect name, odd effect name, status unknown, negative attempts, payload not an object', () => {
    for (const bad of [{ effect: '' }, { effect: 'Has Space' }, { status: 'sent' }, { attempts: -1 }, { attempts: 1.5 }, { payload: 'text' }, { payload: null }, { tenant_id: '' }, { next_attempt_at: 'x' }]) {
      expect(() => OutboxEntry.from({ ...row, ...bad } as never)).toThrow();
    }
  });

  it('copies the payload: changing the source later does not change the entry', () => {
    const source = { sessionId: 's-1' };
    const entry = OutboxEntry.from({ ...row, payload: source });
    source.sessionId = 'evil';
    expect(entry.payload).toEqual({ sessionId: 's-1' });
  });
});
