/**
 * @file    database.spec.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, filters by tenant, switches a choice off with one conditional update and never touches the learning record.
 */
import { describe, expect, it } from 'vitest';
import { ConsentRecordRepository } from './contract.js';
import { DatabaseConsentRecordRepository } from './database.js';

const runnerOf = (rows: unknown[], rowCount: number | null = rows.length) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount } as never; } } };
};
const stored = { id: 'c1', tenant_id: 't1', customer_id: 'cu1', registration_id: null, choice: 'messages', given: true, notice_version: 'v1', language_shown: 'en', changed_at: new Date('2026-12-27T10:00:00.000Z') };
const rec = (over: Record<string, unknown> = {}) => ({ id: 'c1', tenant_id: 't1', customer_id: 'cu1', registration_id: null, choice: 'messages', given: true, notice_version: 'v1', language_shown: 'en', changed_at: '2026-12-27T10:00:00.000Z', ...over }) as never;

describe('DatabaseConsentRecordRepository', () => {
  it('is a ConsentRecordRepository', () => {
    expect(new DatabaseConsentRecordRepository(runnerOf([]).runner)).toBeInstanceOf(ConsentRecordRepository);
  });

  it('insertChoices inserts each row with bindings and gives the stored row; a row for another tenant is refused', async () => {
    const { runner, calls } = runnerOf([stored]);
    const out = await new DatabaseConsentRecordRepository(runner).insertChoices('t1', [rec()]);
    expect(out[0]).toMatchObject({ id: 'c1', choice: 'messages', changed_at: '2026-12-27T10:00:00.000Z' });
    expect(calls[0]!.sql).toMatch(/^INSERT INTO consent_record \(id, tenant_id, customer_id, registration_id, choice, given, notice_version, language_shown, changed_at\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8, \$9\) RETURNING/);
    expect(calls[0]!.bindings.slice(0, 2)).toEqual(['c1', 't1']);
    await expect(new DatabaseConsentRecordRepository(runnerOf([stored]).runner).insertChoices('t2', [rec()])).rejects.toThrow(/another tenant/);
  });

  it('findByOwner filters by tenant and owner with bindings, for a customer and for a registration', async () => {
    const a = runnerOf([stored]);
    expect(await new DatabaseConsentRecordRepository(a.runner).findByOwner('t1', { customerId: "x'; drop table consent_record;--" })).toHaveLength(1);
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 ORDER BY/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    const b = runnerOf([]);
    await new DatabaseConsentRecordRepository(b.runner).findByOwner('t1', { registrationId: 'r1' });
    expect(b.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND registration_id = \$2 ORDER BY/);
  });

  it('switchOff is one conditional update that holds the expected state and never touches the learning record', async () => {
    const { runner, calls } = runnerOf([], 1);
    expect(await new DatabaseConsentRecordRepository(runner).switchOff('t1', 'cu1', 'messages', 'T')).toBe(1);
    expect(calls[0]!.sql).toContain('AND given = true');
    expect(calls[0]!.sql).toContain("AND choice <> 'learning-record'");
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 AND choice = \$3/);
    expect(calls[0]!.bindings).toEqual(['t1', 'cu1', 'messages', 'T']);
    expect(await new DatabaseConsentRecordRepository(runnerOf([], 0).runner).switchOff('t1', 'cu1', 'messages', 'T')).toBe(0);
    expect(await new DatabaseConsentRecordRepository(runnerOf([], null).runner).switchOff('t1', 'cu1', 'messages', 'T')).toBe(0);
  });

  it('attachToCustomer moves the rows of one registration in one tenant', async () => {
    const { runner, calls } = runnerOf([], 3);
    expect(await new DatabaseConsentRecordRepository(runner).attachToCustomer('t1', 'r1', 'cu9')).toBe(3);
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND registration_id = \$2$/);
    expect(calls[0]!.bindings).toEqual(['t1', 'r1', 'cu9']);
  });
});
