/**
 * @file    database.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-02
 * @tc      TC-PLT01-009-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository counts in one statement, filters by tenant, and builds nothing from text.
 */
import { describe, expect, it } from 'vitest';
import { SignInAttemptStateRepository } from './contract.js';
import { DatabaseSignInAttemptStateRepository } from './database.js';

const runnerOf = (rows: unknown[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount: rows.length } as never; } } };
};
const stateRow = { tenant_id: 't1', account_id: "a1'; drop table x;--", failed_count: 3, last_failed_at: new Date('2026-12-27T10:02:00.000Z'), locked_until: new Date('2026-12-27T10:32:00.000Z') };

describe('DatabaseSignInAttemptStateRepository', () => {
  it('is a SignInAttemptStateRepository', () => {
    expect(new DatabaseSignInAttemptStateRepository(runnerOf([]).runner)).toBeInstanceOf(SignInAttemptStateRepository);
  });

  it('increment is one insert-or-update with the values as bindings only, and returns the row', async () => {
    const { runner, calls } = runnerOf([stateRow]);
    const out = await new DatabaseSignInAttemptStateRepository(runner).increment({ tenantId: 't1', accountId: stateRow.account_id, at: 'A', windowStart: 'W', maxFailures: 3, lockedUntil: 'L' });
    expect(calls).toHaveLength(1);
    expect(calls[0]!.sql).toMatch(/^INSERT INTO sign_in_attempt_state .* ON CONFLICT \(tenant_id, account_id\) DO UPDATE SET failed_count = /);
    expect(calls[0]!.sql).toContain('RETURNING');
    expect(calls[0]!.sql).not.toContain('drop table');
    expect(calls[0]!.bindings).toEqual(['t1', stateRow.account_id, 'A', 'W', 3, 'L']);
    expect(out.failed_count).toBe(3);
    expect(out.locked_until).toBe('2026-12-27T10:32:00.000Z');
  });

  it('increment fails when the database gives no row back', async () => {
    await expect(new DatabaseSignInAttemptStateRepository(runnerOf([]).runner).increment({ tenantId: 't1', accountId: 'a', at: 'A', windowStart: 'W', maxFailures: 3, lockedUntil: 'L' })).rejects.toThrow(/no row/);
  });

  it('find and reset filter by tenant and account', async () => {
    const { runner, calls } = runnerOf([stateRow]);
    const repo = new DatabaseSignInAttemptStateRepository(runner);
    expect((await repo.find('t1', 'a1'))?.failed_count).toBe(3);
    await repo.reset('t1', 'a1');
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND account_id = \$2$/);
    expect(calls[1]!.sql).toMatch(/^DELETE FROM sign_in_attempt_state WHERE tenant_id = \$1 AND account_id = \$2$/);
    expect(calls[1]!.bindings).toEqual(['t1', 'a1']);
  });

  it('find gives undefined when there is no row', async () => {
    expect(await new DatabaseSignInAttemptStateRepository(runnerOf([]).runner).find('t1', 'a1')).toBeUndefined();
  });
});
