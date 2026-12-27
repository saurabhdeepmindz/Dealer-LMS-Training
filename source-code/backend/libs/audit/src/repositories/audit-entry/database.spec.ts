/**
 * @file    database.spec.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository only inserts and reads, names the tenant in every statement, takes a per-tenant lock before reading the last entry, and sends values as bindings.
 */
import { describe, expect, it } from 'vitest';
import { AuditEntry } from '../../models/audit-entry.model.js';
import { AuditEntryRepository } from './contract.js';
import { DatabaseAuditEntryRepository } from './database.js';

const runnerOf = (results: { rows: unknown[]; rowCount: number | null }[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  let i = 0;
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return (results[Math.min(i++, results.length - 1)] ?? { rows: [], rowCount: 0 }) as never; } } };
};
const row = { id: 'a-1', tenant_id: 't-1', unit_id: null, kind: 'action', actor_id: "u-1'; drop table audit_entry;--", what: 'did it', result: 'applied', occurred_at: '2026-12-27T10:00:00.000Z', prev_hash: '0'.repeat(64), hash: 'a'.repeat(64) } as const;
const asDb = (r: Record<string, unknown>) => ({ ...r, occurred_at: new Date(r.occurred_at as string) });

describe('DatabaseAuditEntryRepository', () => {
  it('is an AuditEntryRepository with no update or delete statement anywhere', async () => {
    const { runner, calls } = runnerOf([{ rows: [], rowCount: 1 }]);
    const repo = new DatabaseAuditEntryRepository(runner);
    expect(repo).toBeInstanceOf(AuditEntryRepository);
    await repo.append(AuditEntry.from(row));
    await repo.range('t-1');
    await repo.last('t-1');
    expect(calls.map((c) => c.sql).join('\n')).not.toMatch(/\b(UPDATE|DELETE|TRUNCATE|DROP)\b\s+(FROM\s+)?audit_entry|UPDATE audit_entry|DELETE FROM/i);
  });

  it('append inserts with every value as a binding', async () => {
    const { runner, calls } = runnerOf([{ rows: [], rowCount: 1 }]);
    await new DatabaseAuditEntryRepository(runner).append(AuditEntry.from(row));
    expect(calls[0]!.sql).toMatch(/^INSERT INTO audit_entry \(id, tenant_id, unit_id, kind, actor_id, what, result, occurred_at, prev_hash, hash\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8, \$9, \$10\)$/);
    expect(calls[0]!.bindings).toEqual(['a-1', 't-1', null, 'action', row.actor_id, 'did it', 'applied', row.occurred_at, row.prev_hash, row.hash]);
    expect(calls[0]!.sql).not.toContain('drop table');
  });

  it('last takes the per-tenant lock first, then reads the newest entry of the tenant', async () => {
    const { runner, calls } = runnerOf([{ rows: [], rowCount: 1 }, { rows: [asDb(row)], rowCount: 1 }]);
    const e = await new DatabaseAuditEntryRepository(runner).last('t-1');
    expect(e?.id).toBe('a-1');
    expect(calls[0]!.sql).toBe('SELECT pg_advisory_xact_lock(hashtext($1))');
    expect(calls[0]!.bindings).toEqual(['audit_entry:t-1']);
    expect(calls[1]!.sql).toMatch(/WHERE tenant_id = \$1 ORDER BY occurred_at DESC, id DESC LIMIT 1$/);
    expect(calls[1]!.bindings).toEqual(['t-1']);
  });

  it('lastHash is the hash of the newest entry, or 64 zeros when the tenant has none', async () => {
    const some = runnerOf([{ rows: [], rowCount: 1 }, { rows: [asDb(row)], rowCount: 1 }]);
    expect(await new DatabaseAuditEntryRepository(some.runner).lastHash('t-1')).toBe('a'.repeat(64));
    const none = runnerOf([{ rows: [], rowCount: 1 }, { rows: [], rowCount: 0 }]);
    expect(await new DatabaseAuditEntryRepository(none.runner).lastHash('t-1')).toBe('0'.repeat(64));
  });

  it('range selects in time order inside the tenant, with optional bounds and a limit (bindings only)', async () => {
    const { runner, calls } = runnerOf([{ rows: [asDb(row)], rowCount: 1 }]);
    const out = await new DatabaseAuditEntryRepository(runner).range('t-1', { from: '2026-12-27T00:00:00.000Z', to: '2026-12-28T00:00:00.000Z', limit: 10 });
    expect(out).toHaveLength(1);
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND occurred_at >= \$2 AND occurred_at <= \$3 ORDER BY occurred_at, id LIMIT \$4$/);
    expect(calls[0]!.bindings).toEqual(['t-1', '2026-12-27T00:00:00.000Z', '2026-12-28T00:00:00.000Z', 10]);
    const plain = runnerOf([{ rows: [], rowCount: 0 }]);
    await new DatabaseAuditEntryRepository(plain.runner).range('t-1');
    expect(plain.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 ORDER BY occurred_at, id$/);
  });

  it('lets a database refusal reach the caller', async () => {
    const runner = { async query(): Promise<never> { throw new Error('boom'); } };
    await expect(new DatabaseAuditEntryRepository(runner as never).append(AuditEntry.from(row))).rejects.toThrow('boom');
  });
});
