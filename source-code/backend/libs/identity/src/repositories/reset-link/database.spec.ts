/**
 * @file    database.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-08
 * @tc      TC-PLT01-009-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends the hash as a binding value, filters by tenant, and marks a link used in one
 * statement that only works while the link is unused.
 */
import { describe, expect, it } from 'vitest';
import { ResetLinkRepository } from './contract.js';
import { DatabaseResetLinkRepository } from './database.js';

const runnerOf = (rows: unknown[], rowCount: number | null = rows.length) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount } as never; } } };
};
const dbRow = { id: 'r1', tenant_id: 't1', account_id: 'a1', token_hash: 'h'.repeat(64), expires_at: new Date('2026-12-27T11:00:00.000Z'), used_at: null, created_at: new Date('2026-12-27T10:00:00.000Z') };

describe('DatabaseResetLinkRepository', () => {
  it('is a ResetLinkRepository', () => {
    expect(new DatabaseResetLinkRepository(runnerOf([]).runner)).toBeInstanceOf(ResetLinkRepository);
  });

  it('save inserts with every value as a binding (the hash is not in the SQL text)', async () => {
    const { runner, calls } = runnerOf([]);
    await new DatabaseResetLinkRepository(runner).save({ id: 'r1', tenantId: 't1', accountId: 'a1', tokenHash: 'h'.repeat(64), expiresAt: 'E', usedAt: null, createdAt: 'C' });
    expect(calls[0]!.sql).toMatch(/^INSERT INTO reset_link \(id, tenant_id, account_id, token_hash, expires_at, used_at, created_at\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7\)$/);
    expect(calls[0]!.sql).not.toContain('hhhh');
    expect(calls[0]!.bindings).toEqual(['r1', 't1', 'a1', 'h'.repeat(64), 'E', null, 'C']);
  });

  it('findByHash filters by tenant and hash and returns the record', async () => {
    const { runner, calls } = runnerOf([dbRow]);
    const found = await new DatabaseResetLinkRepository(runner).findByHash('t1', "x'; drop table reset_link;--");
    expect(found).toMatchObject({ id: 'r1', accountId: 'a1', usedAt: null, expiresAt: '2026-12-27T11:00:00.000Z' });
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND token_hash = \$2$/);
    expect(calls[0]!.sql).not.toContain('drop table');
  });

  it('findByHash gives undefined when there is no row', async () => {
    expect(await new DatabaseResetLinkRepository(runnerOf([]).runner).findByHash('t1', 'h')).toBeUndefined();
  });

  it('markUsed works only while the link is unused, and says whether this call used it', async () => {
    const yes = runnerOf([], 1);
    expect(await new DatabaseResetLinkRepository(yes.runner).markUsed('t1', 'r1', 'U')).toBe(true);
    expect(yes.calls[0]!.sql).toMatch(/^UPDATE reset_link SET used_at = \$3 WHERE tenant_id = \$1 AND id = \$2 AND used_at IS NULL$/);
    expect(yes.calls[0]!.bindings).toEqual(['t1', 'r1', 'U']);
    expect(await new DatabaseResetLinkRepository(runnerOf([], 0).runner).markUsed('t1', 'r1', 'U')).toBe(false);
    expect(await new DatabaseResetLinkRepository(runnerOf([], null).runner).markUsed('t1', 'r1', 'U')).toBe(false);
  });
});
