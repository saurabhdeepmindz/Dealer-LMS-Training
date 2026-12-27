/**
 * @file    session-end.service.spec.ts
 * @module  Core
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-06
 * @tc      TC-PLT01-010-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every session end (sign-out, idle or absolute time-out, reuse, account lock, role removal, administrator action)
 * goes through one function: the session is revoked, it leaves the active list, an audit entry with the reason is written,
 * all in one transaction (all or nothing).
 */
import { describe, expect, it } from 'vitest';
import { InMemorySessionRepository, Session } from '@libs/identity';
import { SessionEnd } from './session-end.service.js';

const row = (over: Record<string, unknown> = {}) =>
  Session.from({
    id: 's-1', tenant_id: 't-1', owner_id: 'u-1', family_id: 'f-1', refresh_hash: 'a'.repeat(64), status: 'active',
    issued_at: '2026-12-27T10:00:00.000Z', last_seen_at: '2026-12-27T10:00:00.000Z', absolute_expires_at: '2026-12-27T18:00:00.000Z', ended_reason: null, ...over,
  } as never);

/** A transaction that undoes the repository and the audit list when the work throws. */
function setup(over: { auditFails?: boolean } = {}) {
  const repo = new InMemorySessionRepository();
  const audit: Record<string, unknown>[] = [];
  const events: string[] = [];
  const tx = {
    async run<T>(work: () => Promise<T>): Promise<T> {
      const snapshot = new Map(repo.rows);
      const auditLen = audit.length;
      events.push('begin');
      try {
        const out = await work();
        events.push('commit');
        return out;
      } catch (e) {
        repo.rows.clear();
        for (const [k, v] of snapshot) repo.rows.set(k, v);
        audit.length = auditLen;
        events.push('rollback');
        throw e;
      }
    },
  };
  const sink = { async record(entry: Record<string, unknown>) { if (over.auditFails) throw new Error('audit down'); audit.push(entry); } };
  return { repo, audit, events, end: new SessionEnd(repo, sink as never, tx) };
}

describe('SessionEnd.end (one sign-in)', () => {
  it('revokes the whole family with the reason, takes it off the active list and writes one audit entry', async () => {
    const { repo, audit, end } = setup();
    await repo.insert(row());
    await repo.insert(row({ id: 's-2', refresh_hash: 'b'.repeat(64), status: 'used' }));
    const out = await end.end({ tenantId: 't-1', familyId: 'f-1' }, 'sign-out', 'u-1');
    expect(out).toEqual({ revoked: 2, clearCookie: true });
    expect((await repo.findById('t-1', 's-1'))?.ended_reason).toBe('sign-out');
    expect(await repo.listActive('t-1', 'u-1')).toEqual([]);
    expect(audit).toHaveLength(1);
    expect(audit[0]).toMatchObject({ kind: 'session-end', actorId: 'u-1', tenantId: 't-1', result: 'applied' });
    expect(String(audit[0]!.what)).toContain('sign-out');
  });

  it('uses "system" as the actor when none is given (time-outs, reuse)', async () => {
    const { repo, audit, end } = setup();
    await repo.insert(row());
    await end.end({ tenantId: 't-1', familyId: 'f-1' }, 'idle-timeout');
    expect(audit[0]).toMatchObject({ actorId: 'system' });
  });

  it('does nothing and writes nothing when nothing is left to end (a repeated end is harmless)', async () => {
    const { repo, audit, end } = setup();
    await repo.insert(row());
    await end.end({ tenantId: 't-1', familyId: 'f-1' }, 'sign-out');
    const again = await end.end({ tenantId: 't-1', familyId: 'f-1' }, 'sign-out');
    expect(again).toEqual({ revoked: 0, clearCookie: false });
    expect(audit).toHaveLength(1);
  });

  it('does not touch another family or another tenant', async () => {
    const { repo, end } = setup();
    await repo.insert(row());
    await repo.insert(row({ id: 's-3', family_id: 'f-2', refresh_hash: 'c'.repeat(64) }));
    await repo.insert(row({ id: 's-4', tenant_id: 't-2', refresh_hash: 'd'.repeat(64) }));
    await end.end({ tenantId: 't-1', familyId: 'f-1' }, 'sign-out');
    expect((await repo.findById('t-1', 's-3'))?.status).toBe('active');
    expect((await repo.findById('t-2', 's-4'))?.status).toBe('active');
  });
});

describe('SessionEnd.end (every session of an owner)', () => {
  it('ends every active family of the owner (account lock, role removal, administrator action)', async () => {
    const { repo, audit, end } = setup();
    await repo.insert(row());
    await repo.insert(row({ id: 's-2', family_id: 'f-2', refresh_hash: 'b'.repeat(64) }));
    await repo.insert(row({ id: 's-5', owner_id: 'u-2', family_id: 'f-5', refresh_hash: 'e'.repeat(64) }));
    const out = await end.end({ tenantId: 't-1', ownerId: 'u-1' }, 'account-lock', 'admin-1');
    expect(out.revoked).toBe(2);
    expect(await repo.listActive('t-1', 'u-1')).toEqual([]);
    expect((await repo.findById('t-1', 's-5'))?.status).toBe('active');
    expect(audit[0]).toMatchObject({ actorId: 'admin-1' });
  });
});

describe('SessionEnd all or nothing and checks', () => {
  it('rolls the revoke back when the audit entry cannot be written (the end and its record commit together)', async () => {
    const { repo, events, end } = setup({ auditFails: true });
    await repo.insert(row());
    await expect(end.end({ tenantId: 't-1', familyId: 'f-1' }, 'sign-out')).rejects.toThrow('audit down');
    expect((await repo.findById('t-1', 's-1'))?.status).toBe('active');
    expect(events).toEqual(['begin', 'rollback']);
  });

  it('runs all steps inside one transaction', async () => {
    const { repo, events, end } = setup();
    await repo.insert(row());
    await end.end({ tenantId: 't-1', familyId: 'f-1' }, 'reuse');
    expect(events).toEqual(['begin', 'commit']);
  });

  it('refuses a reason that is not on the list and a target without a tenant', async () => {
    const { end } = setup();
    await expect(end.end({ tenantId: 't-1', familyId: 'f-1' }, 'because' as never)).rejects.toThrow(/reason/);
    await expect(end.end({ tenantId: '', familyId: 'f-1' }, 'sign-out')).rejects.toThrow(/target/);
    await expect(end.end({ tenantId: 't-1' } as never, 'sign-out')).rejects.toThrow(/target/);
  });

  it('accepts every reason of the story', async () => {
    for (const reason of ['sign-out', 'idle-timeout', 'absolute-timeout', 'reuse', 'account-lock', 'role-removed', 'administrator', 'sign-in-renewed', 'password-reset'] as const) {
      const { repo, end } = setup();
      await repo.insert(row());
      await expect(end.end({ tenantId: 't-1', familyId: 'f-1' }, reason)).resolves.toMatchObject({ revoked: 1 });
    }
  });
});
