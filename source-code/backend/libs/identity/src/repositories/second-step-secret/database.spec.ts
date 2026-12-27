/**
 * @file    database.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-10
 * @tc      TC-PLT01-009-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository filters by tenant and account with bindings only, and reads a reference, not a secret.
 */
import { describe, expect, it } from 'vitest';
import { SecondStepSecretRepository } from './contract.js';
import { DatabaseSecondStepSecretRepository } from './database.js';

const runnerOf = (rows: unknown[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount: rows.length } as never; } } };
};

describe('DatabaseSecondStepSecretRepository', () => {
  it('is a SecondStepSecretRepository', () => {
    expect(new DatabaseSecondStepSecretRepository(runnerOf([]).runner)).toBeInstanceOf(SecondStepSecretRepository);
  });

  it('find filters by tenant and account with bindings and returns the reference', async () => {
    const { runner, calls } = runnerOf([{ tenant_id: 't1', account_id: "a1'; drop table x;--", secret_ref: 'key-ref-1', enrolled_at: new Date('2026-12-27T10:00:00.000Z') }]);
    const found = await new DatabaseSecondStepSecretRepository(runner).find('t1', "a1'; drop table x;--");
    expect(found).toEqual({ tenantId: 't1', accountId: "a1'; drop table x;--", secretRef: 'key-ref-1', enrolledAt: '2026-12-27T10:00:00.000Z' });
    expect(calls[0]!.sql).toMatch(/FROM second_step_secret WHERE tenant_id = \$1 AND account_id = \$2$/);
    expect(calls[0]!.sql).not.toContain('drop table');
  });

  it('find gives undefined when there is no row', async () => {
    expect(await new DatabaseSecondStepSecretRepository(runnerOf([]).runner).find('t1', 'a1')).toBeUndefined();
  });
});
