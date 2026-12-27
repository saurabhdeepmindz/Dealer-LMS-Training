/**
 * @file    database.spec.ts
 * @module  Database
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-04
 * @tc      TC-PLT01-006-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database outbox repository writes with the handle of the open transaction (so the entry and the action
 * commit or roll back together), claims with FOR UPDATE SKIP LOCKED, and sends values only as bindings. No database runs here.
 */
import { describe, expect, it } from 'vitest';
import { OutboxEntry } from '../../models/outbox-entry.model.js';
import { OutboxEntryRepository } from './contract.js';
import { DatabaseOutboxEntryRepository } from './database.js';

const runnerOf = (result: { rows: unknown[]; rowCount: number | null } = { rows: [], rowCount: 1 }) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return result as never; } } };
};
const entry = OutboxEntry.from({ id: 'o-1', tenant_id: 't-1', effect: 'cache.clear', payload: { k: "x'; drop table y;--" }, status: 'new', attempts: 0, next_attempt_at: '2026-12-27T10:00:00.000Z', created_at: '2026-12-27T10:00:00.000Z' });

describe('DatabaseOutboxEntryRepository', () => {
  it('implements the contract', () => {
    expect(new DatabaseOutboxEntryRepository(runnerOf().runner)).toBeInstanceOf(OutboxEntryRepository);
  });

  it('add writes on the handle of the open transaction, not on the pool (same commit, same rollback)', async () => {
    const pool = runnerOf();
    const trx = runnerOf();
    await new DatabaseOutboxEntryRepository(pool.runner).add(entry, trx.runner);
    expect(trx.calls).toHaveLength(1);
    expect(pool.calls).toHaveLength(0);
    expect(trx.calls[0].sql).toMatch(/INSERT INTO outbox_entry/);
  });

  it('add without a handle uses the pool; values are bindings, the payload goes as text, never in the SQL', async () => {
    const pool = runnerOf();
    await new DatabaseOutboxEntryRepository(pool.runner).add(entry);
    expect(pool.calls[0].sql).not.toContain('drop table');
    expect(pool.calls[0].bindings).toContain(JSON.stringify({ k: "x'; drop table y;--" }));
  });

  it('claimBatch takes due new entries with FOR UPDATE SKIP LOCKED, counts the attempt and leases the entry', async () => {
    const { calls, runner } = runnerOf({ rows: [{ id: 'o-1', tenant_id: 't-1', effect: 'cache.clear', payload: { a: 1 }, status: 'new', attempts: 1, next_attempt_at: new Date('2026-12-27T10:01:00.000Z'), created_at: new Date('2026-12-27T10:00:00.000Z') }], rowCount: 1 });
    const got = await new DatabaseOutboxEntryRepository(runner).claimBatch(10, new Date('2026-12-27T10:00:00.000Z'), 60);
    expect(calls[0].sql).toMatch(/FOR UPDATE SKIP LOCKED/);
    expect(calls[0].sql).toMatch(/status = 'new' AND next_attempt_at <= \$1/);
    expect(calls[0].sql).toMatch(/attempts = attempts \+ 1/);
    expect(calls[0].bindings).toEqual(['2026-12-27T10:00:00.000Z', 10, '2026-12-27T10:01:00.000Z']);
    expect(got[0].next_attempt_at).toBe('2026-12-27T10:01:00.000Z');
  });

  it('markDone and markFailed update by id', async () => {
    const { calls, runner } = runnerOf();
    const repo = new DatabaseOutboxEntryRepository(runner);
    await repo.markDone('o-1');
    await repo.markFailed('o-1', new Date('2026-12-27T10:05:00.000Z'));
    await repo.markFailed('o-1', null);
    expect(calls[0].sql).toMatch(/SET status = 'done' WHERE id = \$1/);
    expect(calls[1].sql).toMatch(/SET next_attempt_at = \$2 WHERE id = \$1/);
    expect(calls[1].bindings).toEqual(['o-1', '2026-12-27T10:05:00.000Z']);
    expect(calls[2].sql).toMatch(/SET status = 'failed' WHERE id = \$1/);
  });

  it('refuses a batch size that is not a whole number from 1 to 500 and a lease that is not positive', async () => {
    const repo = new DatabaseOutboxEntryRepository(runnerOf().runner);
    for (const n of [0, -1, 1.5, 501, Number.NaN]) await expect(repo.claimBatch(n, new Date(), 60)).rejects.toThrow();
    await expect(repo.claimBatch(5, new Date(), 0)).rejects.toThrow();
  });

  it('does not hide a database failure', async () => {
    const repo = new DatabaseOutboxEntryRepository({ query: async () => { throw new Error('db down'); } });
    await expect(repo.markDone('o-1')).rejects.toThrow('db down');
  });
});
