/**
 * @file    rls-session.service.spec.ts
 * @module  Database
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-11
 * @tc      TC-PLT01-001-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: at the start of every transaction the tenant (and unit) are set in the database session, so the row-level policy
 * protects even a query that forgot the tenant condition.
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '../tenant-context.js';
import { RlsSession } from './rls-session.service.js';

const ctx = new TenantContext();
const trxOf = () => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return {
    calls,
    trx: {
      async raw(sql: string, bindings: readonly unknown[]) {
        calls.push({ sql, bindings });
        return undefined;
      },
    },
  };
};

describe('RlsSession.bind', () => {
  const rls = new RlsSession(ctx);

  it('sets the tenant and the unit for this transaction only (set_config with is_local true)', async () => {
    const { calls, trx } = trxOf();
    await ctx.run({ tenantId: 't-1', unitId: 'unit-7' }, () => rls.bind(trx));
    expect(calls).toHaveLength(1);
    expect(calls[0].sql).toMatch(/set_config\('app\.tenant_id'.*true\)/);
    expect(calls[0].sql).toMatch(/set_config\('app\.unit_id'.*true\)/);
    expect(calls[0].bindings).toEqual(['t-1', 'unit-7']);
  });

  it('passes the values as bindings, never inside the SQL text', async () => {
    const { calls, trx } = trxOf();
    await ctx.run({ tenantId: "t-1'; drop table x;--" }, () => rls.bind(trx));
    expect(calls[0].sql).not.toContain('drop table');
    expect(calls[0].bindings[0]).toBe("t-1'; drop table x;--");
  });

  it('sets an empty unit when the caller has no unit (tenant-wide)', async () => {
    const { calls, trx } = trxOf();
    await ctx.run({ tenantId: 't-1' }, () => rls.bind(trx));
    expect(calls[0].bindings).toEqual(['t-1', '']);
  });

  it('refuses when there is no tenant in the scope and runs nothing', async () => {
    const { calls, trx } = trxOf();
    await expect(rls.bind(trx)).rejects.toThrow();
    expect(calls).toHaveLength(0);
  });

  it('does not hide a database failure', async () => {
    const trx = { raw: async () => { throw new Error('db down'); } };
    await expect(ctx.run({ tenantId: 't-1' }, () => rls.bind(trx))).rejects.toThrow('db down');
  });
});
