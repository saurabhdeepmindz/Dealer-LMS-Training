/**
 * @file    database.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, filters by tenant first and closes a registration with one conditional update.
 */
import { describe, expect, it } from 'vitest';
import { RegistrationRepository } from './contract.js';
import { DatabaseRegistrationRepository } from './database.js';

const runnerOf = (rows: unknown[], rowCount: number | null = rows.length) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount } as never; } } };
};
const stored = { id: 'r1', tenant_id: 't1', handle_hash: 'hh1', dealer_id: 'd1', device_kind: 'phone', language: 'en', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', mobile_hash: 'mh1', customer_id: null, status: 'new', created_at: new Date('2026-12-27T10:00:00.000Z') };
const row = (over: Record<string, unknown> = {}) => ({ id: 'r1', tenant_id: 't1', handle_hash: 'hh1', dealer_id: 'd1', device_kind: 'phone', language: 'en', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', mobile_hash: 'mh1', customer_id: null, status: 'new', created_at: '2026-12-27T10:00:00.000Z', ...over }) as never;

describe('DatabaseRegistrationRepository', () => {
  it('is a RegistrationRepository', () => {
    expect(new DatabaseRegistrationRepository(runnerOf([]).runner)).toBeInstanceOf(RegistrationRepository);
  });

  it('insert uses twelve bindings and gives the stored row; a row for another tenant is refused', async () => {
    const a = runnerOf([stored]);
    const out = await new DatabaseRegistrationRepository(a.runner).insert('t1', row());
    expect(out.created_at).toBe('2026-12-27T10:00:00.000Z');
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO registration \(id, tenant_id, handle_hash,.*created_at\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8, \$9, \$10, \$11, \$12\) RETURNING/);
    expect(a.calls[0]!.bindings).toHaveLength(12);
    await expect(new DatabaseRegistrationRepository(runnerOf([stored]).runner).insert('t2', row())).rejects.toThrow(/another tenant/);
  });

  it('findByHandleHash and findOpenByMobileHash filter by tenant first, with bindings, and give a row or nothing', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseRegistrationRepository(a.runner);
    expect((await repo.findByHandleHash('t1', "x'; drop table registration;--"))?.id).toBe('r1');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND handle_hash = \$2$/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect((await repo.findOpenByMobileHash('t1', 'mh1'))?.id).toBe('r1');
    expect(a.calls[1]!.sql).toMatch(/WHERE tenant_id = \$1 AND mobile_hash = \$2 AND status <> 'used'$/);
    expect(await new DatabaseRegistrationRepository(runnerOf([]).runner).findByHandleHash('t1', 'x')).toBeUndefined();
    expect(await new DatabaseRegistrationRepository(runnerOf([]).runner).findOpenByMobileHash('t1', 'x')).toBeUndefined();
  });

  it('markUsed is one conditional update that holds the expected state and keeps the customer when none is given', async () => {
    const a = runnerOf([], 1);
    expect(await new DatabaseRegistrationRepository(a.runner).markUsed('t1', 'r1', 'cu1')).toBe(1);
    expect(a.calls[0]!.sql).toBe("UPDATE registration SET status = 'used', customer_id = COALESCE($3, customer_id) WHERE tenant_id = $1 AND id = $2 AND status <> 'used'");
    expect(a.calls[0]!.bindings).toEqual(['t1', 'r1', 'cu1']);
    expect(await new DatabaseRegistrationRepository(runnerOf([], 0).runner).markUsed('t1', 'r1', null)).toBe(0);
    expect(await new DatabaseRegistrationRepository(runnerOf([], null).runner).markUsed('t1', 'r1', null)).toBe(0);
  });
});
