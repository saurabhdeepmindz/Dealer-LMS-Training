/**
 * @file    database.spec.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends the hash only as a binding value, filters by tenant, and builds nothing from text.
 */
import { describe, expect, it } from 'vitest';
import { Credential } from '../../models/credential.model.js';
import { CredentialRepository } from './contract.js';
import { DatabaseCredentialRepository } from './database.js';

const runnerOf = (result: { rows: unknown[]; rowCount: number | null }) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return result as never; } } };
};
const row = { id: 'c-1', tenant_id: 't-1', owner_id: "u-1'; drop table credential;--", kind: 'password', hash: '$argon2id$v=19$m=64,t=1,p=1$c2FsdA$aGFzaA', algorithm: 'argon2id', created_at: '2026-12-27T10:00:00.000Z' } as const;

describe('DatabaseCredentialRepository', () => {
  it('is a CredentialRepository', () => {
    expect(new DatabaseCredentialRepository(runnerOf({ rows: [], rowCount: 0 }).runner)).toBeInstanceOf(CredentialRepository);
  });

  it('save inserts with every value as a binding (the hash is not in the SQL text)', async () => {
    const { runner, calls } = runnerOf({ rows: [], rowCount: 1 });
    await new DatabaseCredentialRepository(runner).save(Credential.from(row));
    expect(calls).toHaveLength(1);
    expect(calls[0]!.sql).toMatch(/^INSERT INTO credential \(id, tenant_id, owner_id, kind, hash, algorithm, created_at\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7\)$/);
    expect(calls[0]!.sql).not.toContain('argon2id');
    expect(calls[0]!.bindings).toEqual(['c-1', 't-1', row.owner_id, 'password', row.hash, 'argon2id', row.created_at]);
  });

  it('findByOwner filters by tenant, owner and kind, newest first, one row', async () => {
    const { runner, calls } = runnerOf({ rows: [{ ...row, created_at: new Date('2026-12-27T10:00:00.000Z') }], rowCount: 1 });
    const found = await new DatabaseCredentialRepository(runner).findByOwner('t-1', row.owner_id, 'password');
    expect(found?.id).toBe('c-1');
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND owner_id = \$2 AND kind = \$3 ORDER BY created_at DESC LIMIT 1$/);
    expect(calls[0]!.bindings).toEqual(['t-1', row.owner_id, 'password']);
    expect(calls[0]!.sql).not.toContain('drop table');
  });

  it('findByOwner gives undefined when there is no row', async () => {
    expect(await new DatabaseCredentialRepository(runnerOf({ rows: [], rowCount: 0 }).runner).findByOwner('t-1', 'u-1', 'token')).toBeUndefined();
  });

  it('save reports a database refusal (such as a repeated id) to the caller', async () => {
    const runner = { async query(): Promise<never> { throw new Error('duplicate key'); } };
    await expect(new DatabaseCredentialRepository(runner as never).save(Credential.from(row))).rejects.toThrow('duplicate key');
  });
});
