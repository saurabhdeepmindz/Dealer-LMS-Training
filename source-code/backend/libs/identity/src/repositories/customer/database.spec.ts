/**
 * @file    database.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, filters by tenant first and changes the language with one conditional update.
 */
import { describe, expect, it } from 'vitest';
import { CustomerRepository } from './contract.js';
import { DatabaseCustomerRepository } from './database.js';

const runnerOf = (rows: unknown[], rowCount: number | null = rows.length) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount } as never; } } };
};
const stored = { id: 'cu1', tenant_id: 't1', customer_code: 'CUS-000001', dealer_id: 'd1', name_encrypted: 'v1:abc', mobile_encrypted: 'v1:def', mobile_hash: 'hash-1', language: 'en', created_at: new Date('2026-12-27T10:00:00.000Z') };
const row = (over: Record<string, unknown> = {}) => ({ id: 'cu1', tenant_id: 't1', customer_code: 'CUS-000001', dealer_id: 'd1', name_encrypted: 'v1:abc', mobile_encrypted: 'v1:def', mobile_hash: 'hash-1', language: 'en', created_at: '2026-12-27T10:00:00.000Z', ...over }) as never;

describe('DatabaseCustomerRepository', () => {
  it('is a CustomerRepository', () => {
    expect(new DatabaseCustomerRepository(runnerOf([]).runner)).toBeInstanceOf(CustomerRepository);
  });

  it('findByMobileHash filters by tenant and hash with bindings, gives the customer or nothing', async () => {
    const a = runnerOf([stored]);
    const found = await new DatabaseCustomerRepository(a.runner).findByMobileHash('t1', "x'; drop table customer;--");
    expect(found?.created_at).toBe('2026-12-27T10:00:00.000Z');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND mobile_hash = \$2$/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(a.calls[0]!.bindings).toEqual(['t1', "x'; drop table customer;--"]);
    expect(await new DatabaseCustomerRepository(runnerOf([]).runner).findByMobileHash('t1', 'h')).toBeUndefined();
  });

  it('findById filters by tenant and id', async () => {
    const a = runnerOf([stored]);
    expect((await new DatabaseCustomerRepository(a.runner).findById('t1', 'cu1'))?.id).toBe('cu1');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND id = \$2$/);
    expect(await new DatabaseCustomerRepository(runnerOf([]).runner).findById('t1', 'x')).toBeUndefined();
  });

  it('insert uses nine bindings, takes the tenant from the caller argument only and refuses a row of another tenant', async () => {
    const a = runnerOf([stored]);
    const out = await new DatabaseCustomerRepository(a.runner).insert('t1', row());
    expect(out.customer_code).toBe('CUS-000001');
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO customer \(id, tenant_id, customer_code, dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8, \$9\) RETURNING/);
    expect(a.calls[0]!.bindings).toHaveLength(9);
    await expect(new DatabaseCustomerRepository(runnerOf([stored]).runner).insert('t2', row())).rejects.toThrow(/another tenant/);
  });

  it('setLanguage is one conditional update that holds the expected language', async () => {
    const a = runnerOf([], 1);
    expect(await new DatabaseCustomerRepository(a.runner).setLanguage('t1', 'cu1', 'en', 'hi')).toBe(1);
    expect(a.calls[0]!.sql).toBe('UPDATE customer SET language = $4 WHERE tenant_id = $1 AND id = $2 AND language = $3');
    expect(a.calls[0]!.bindings).toEqual(['t1', 'cu1', 'en', 'hi']);
    expect(await new DatabaseCustomerRepository(runnerOf([], 0).runner).setLanguage('t1', 'cu1', 'en', 'hi')).toBe(0);
    expect(await new DatabaseCustomerRepository(runnerOf([], null).runner).setLanguage('t1', 'cu1', 'en', 'hi')).toBe(0);
  });
});
