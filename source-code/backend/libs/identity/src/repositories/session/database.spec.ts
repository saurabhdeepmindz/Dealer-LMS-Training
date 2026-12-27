/**
 * @file    database.spec.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository names the tenant in every statement, sends values only as bindings, and locks the row it reads for a refresh.
 */
import { describe, expect, it } from 'vitest';
import { Session } from '../../models/session.model.js';
import { SessionRepository } from './contract.js';
import { DatabaseSessionRepository } from './database.js';

const runnerOf = (result: { rows: unknown[]; rowCount: number | null }) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return result as never; } } };
};
const row = {
  id: 's-1', tenant_id: 't-1', owner_id: "u-1'; drop table session;--", family_id: 'f-1', refresh_hash: 'a'.repeat(64), status: 'active',
  issued_at: '2026-12-27T10:00:00.000Z', last_seen_at: '2026-12-27T10:00:00.000Z', absolute_expires_at: '2026-12-27T18:00:00.000Z', ended_reason: null,
} as const;
const asDb = (r: Record<string, unknown>) => ({ ...r, issued_at: new Date(r.issued_at as string), last_seen_at: new Date(r.last_seen_at as string), absolute_expires_at: new Date(r.absolute_expires_at as string) });

describe('DatabaseSessionRepository', () => {
  it('is a SessionRepository', () => {
    expect(new DatabaseSessionRepository(runnerOf({ rows: [], rowCount: 0 }).runner)).toBeInstanceOf(SessionRepository);
  });

  it('insert sends every value as a binding (the refresh hash is not in the text)', async () => {
    const { runner, calls } = runnerOf({ rows: [], rowCount: 1 });
    await new DatabaseSessionRepository(runner).insert(Session.from(row));
    expect(calls[0]!.sql).toMatch(/^INSERT INTO session \(id, tenant_id, owner_id, family_id, refresh_hash, status, issued_at, last_seen_at, absolute_expires_at, ended_reason\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8, \$9, \$10\)$/);
    expect(calls[0]!.bindings).toEqual(['s-1', 't-1', row.owner_id, 'f-1', row.refresh_hash, 'active', row.issued_at, row.last_seen_at, row.absolute_expires_at, null]);
    expect(calls[0]!.sql).not.toContain(row.refresh_hash);
  });

  it('lockByRefreshHash selects FOR UPDATE inside the tenant', async () => {
    const { runner, calls } = runnerOf({ rows: [asDb(row)], rowCount: 1 });
    const found = await new DatabaseSessionRepository(runner).lockByRefreshHash('t-1', row.refresh_hash);
    expect(found?.id).toBe('s-1');
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND refresh_hash = \$2 FOR UPDATE$/);
    expect(calls[0]!.bindings).toEqual(['t-1', row.refresh_hash]);
  });

  it('findById and lockByRefreshHash give undefined when there is no row', async () => {
    const repo = new DatabaseSessionRepository(runnerOf({ rows: [], rowCount: 0 }).runner);
    expect(await repo.findById('t-1', 's-9')).toBeUndefined();
    expect(await repo.lockByRefreshHash('t-1', 'b'.repeat(64))).toBeUndefined();
  });

  it('markUsed changes an ACTIVE session only and is true only when one row changed', async () => {
    const { runner, calls } = runnerOf({ rows: [], rowCount: 1 });
    expect(await new DatabaseSessionRepository(runner).markUsed('t-1', 's-1')).toBe(true);
    expect(calls[0]!.sql).toMatch(/^UPDATE session SET status = 'used' WHERE tenant_id = \$1 AND id = \$2 AND status = 'active'$/);
    expect(await new DatabaseSessionRepository(runnerOf({ rows: [], rowCount: 0 }).runner).markUsed('t-1', 's-1')).toBe(false);
  });

  it('revokeFamily revokes every session of the family that is not already revoked, with the reason as a binding', async () => {
    const { runner, calls } = runnerOf({ rows: [], rowCount: 3 });
    expect(await new DatabaseSessionRepository(runner).revokeFamily('t-1', 'f-1', 'reuse')).toBe(3);
    expect(calls[0]!.sql).toMatch(/^UPDATE session SET status = 'revoked', ended_reason = \$3 WHERE tenant_id = \$1 AND family_id = \$2 AND status <> 'revoked'$/);
    expect(calls[0]!.bindings).toEqual(['t-1', 'f-1', 'reuse']);
  });

  it('listActive lists active sessions of the owner in the tenant', async () => {
    const { runner, calls } = runnerOf({ rows: [asDb(row)], rowCount: 1 });
    const list = await new DatabaseSessionRepository(runner).listActive('t-1', row.owner_id);
    expect(list).toHaveLength(1);
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND owner_id = \$2 AND status = 'active' ORDER BY issued_at$/);
    expect(calls[0]!.bindings).toEqual(['t-1', row.owner_id]);
  });

  it('touch moves last_seen_at of an active session only', async () => {
    const { runner, calls } = runnerOf({ rows: [], rowCount: 1 });
    await new DatabaseSessionRepository(runner).touch('t-1', 's-1', '2026-12-27T10:30:00.000Z');
    expect(calls[0]!.sql).toMatch(/^UPDATE session SET last_seen_at = \$3 WHERE tenant_id = \$1 AND id = \$2 AND status = 'active'$/);
    expect(calls[0]!.bindings).toEqual(['t-1', 's-1', '2026-12-27T10:30:00.000Z']);
  });

  it('listExpired selects active sessions past the idle cutoff or the absolute time, with a limit', async () => {
    const { runner, calls } = runnerOf({ rows: [asDb(row)], rowCount: 1 });
    await new DatabaseSessionRepository(runner).listExpired('t-1', '2026-12-27T11:00:00.000Z', '2026-12-27T13:00:00.000Z', 50);
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND status = 'active' AND \(last_seen_at < \$2 OR absolute_expires_at <= \$3\) ORDER BY issued_at LIMIT \$4$/);
    expect(calls[0]!.bindings).toEqual(['t-1', '2026-12-27T11:00:00.000Z', '2026-12-27T13:00:00.000Z', 50]);
  });

  it('lets a database refusal reach the caller', async () => {
    const runner = { async query(): Promise<never> { throw new Error('boom'); } };
    await expect(new DatabaseSessionRepository(runner as never).insert(Session.from(row))).rejects.toThrow('boom');
  });
});

describe('DatabaseSessionRepository.listIdleBefore (US-CUS02-003, ST-CUS02-003-BE-05)', () => {
  it('selects the active sessions of the tenant last seen before the cutoff, with every value as a binding and a limit', async () => {
    const { runner, calls } = runnerOf({ rows: [asDb(row)], rowCount: 1 });
    const found = await new DatabaseSessionRepository(runner).listIdleBefore('t-1', '2026-12-27T11:00:00.000Z', 50);
    expect(found.map((s) => s.id)).toEqual(['s-1']);
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND status = 'active' AND last_seen_at < \$2 ORDER BY last_seen_at LIMIT \$3$/);
    expect(calls[0]!.bindings).toEqual(['t-1', '2026-12-27T11:00:00.000Z', 50]);
  });

  it('builds no text from the input and refuses a limit that is not a whole number from 1 up', async () => {
    const { runner, calls } = runnerOf({ rows: [], rowCount: 0 });
    const repo = new DatabaseSessionRepository(runner);
    await repo.listIdleBefore("t-1'; drop table session;--", "2026-12-27T11:00:00.000Z'; --", 5);
    expect(calls[0]!.sql).not.toMatch(/drop|--/);
    for (const bad of [0, -3, 2.5]) await expect(repo.listIdleBefore('t-1', '2026-12-27T11:00:00.000Z', bad)).rejects.toThrow('limit');
    expect(calls).toHaveLength(1);
  });
});
