/**
 * @file    database.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-06
 * @tc      TC-PLT01-009-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends the hash only as a binding value, filters by tenant and account, and builds nothing from text.
 */
import { describe, expect, it } from 'vitest';
import { PasswordHistoryRepository } from './contract.js';
import { DatabasePasswordHistoryRepository } from './database.js';

const runnerOf = (rows: unknown[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount: rows.length } as never; } } };
};

describe('DatabasePasswordHistoryRepository', () => {
  it('is a PasswordHistoryRepository', () => {
    expect(new DatabasePasswordHistoryRepository(runnerOf([]).runner)).toBeInstanceOf(PasswordHistoryRepository);
  });

  it('recent filters by tenant and account, newest first, with the limit as a binding', async () => {
    const { runner, calls } = runnerOf([{ password_hash: 'h2' }, { password_hash: 'h1' }]);
    expect(await new DatabasePasswordHistoryRepository(runner).recent('t1', "a1'; drop table password_history;--", 5)).toEqual(['h2', 'h1']);
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND account_id = \$2 ORDER BY created_at DESC LIMIT \$3$/);
    expect(calls[0]!.sql).not.toContain('drop table');
    expect(calls[0]!.bindings).toEqual(['t1', "a1'; drop table password_history;--", 5]);
  });

  it('add inserts with every value as a binding (the hash is not in the SQL text)', async () => {
    const { runner, calls } = runnerOf([]);
    await new DatabasePasswordHistoryRepository(runner).add({ id: 'p1', tenantId: 't1', accountId: 'a1', hash: '$argon2id$v=19$abc', createdAt: '2026-12-27T10:00:00.000Z' });
    expect(calls[0]!.sql).toMatch(/^INSERT INTO password_history \(id, tenant_id, account_id, password_hash, created_at\) VALUES \(\$1, \$2, \$3, \$4, \$5\)$/);
    expect(calls[0]!.sql).not.toContain('argon2id');
    expect(calls[0]!.bindings).toEqual(['p1', 't1', 'a1', '$argon2id$v=19$abc', '2026-12-27T10:00:00.000Z']);
  });
});
