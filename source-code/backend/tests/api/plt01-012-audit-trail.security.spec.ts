/**
 * @file    plt01-012-audit-trail.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the two security tests of the story "Platform writes tamper-evident audit entries", run against the built
 * classes: AuditWriter, AuditContextBuilder, AuditChainHasher, AuditChainVerifier, AuditInterceptor, the audit repository (in memory)
 * and the audit migration, with a transaction that undoes a failed action.
 * Results go to docs/releases/R2/sprints/S03/test-results/security/.
 */
import 'reflect-metadata';
import { lastValueFrom, of } from 'rxjs';
import { describe, expect, it } from 'vitest';
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { LogMasker } from '@libs/common';
import {
  Audited, AuditChainHasher, AuditChainVerifier, AuditContextBuilder, AuditEntry, AuditInterceptor, AuditWriteFailedException, AuditWriter, InMemoryAuditEntryRepository,
} from '@libs/audit';
import { SessionEnd } from '@libs/core';
import { InMemorySessionRepository, Session } from '@libs/identity';
import { AuditChainCheck } from '../../apps/scheduler-job/src/services/audit-chain-check.service.js';
import { CreateAuditEntryMigration } from '../../migrations/202612271127_create_audit_entry.js';

const keys = { async getKey() { return Buffer.alloc(32, 3); } };
function world() {
  const repo = new InMemoryAuditEntryRepository();
  const hasher = new AuditChainHasher(keys);
  const clock = { t: Date.parse('2026-12-27T10:00:00.000Z') };
  let n = 0;
  const writer = new AuditWriter(new AuditContextBuilder(), hasher, repo, new LogMasker(), () => (clock.t += 1000), () => `e-${(n += 1)}`);
  const tx = {
    async run<T>(work: () => Promise<T>): Promise<T> {
      const snapshot = [...repo.rows];
      try { return await work(); } catch (e) { repo.rows = snapshot; throw e; }
    },
  };
  return { repo, hasher, writer, tx, verifier: new AuditChainVerifier(repo, hasher) };
}
const caller = { caller: { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' } };
const edit = (e: AuditEntry, change: Record<string, unknown>) => AuditEntry.from({ ...(e as unknown as Record<string, unknown>), ...change } as never);

class Admin {
  @Audited('change price list')
  change(): void {}
}
const ctx = (req: Record<string, unknown>) =>
  ({ getHandler: () => Admin.prototype.change, getClass: () => Admin, switchToHttp: () => ({ getRequest: () => req }) }) as unknown as ExecutionContext;

describe('US-PLT01-012 security tests', () => {
  /**
   * @tc TC-PLT01-012-S01
   * @ac AC-US-PLT01-012-01
   * @owasp AC-SEC-PLT-50
   * Given the audit log, when a past entry is changed or removed, then the change is detected.
   */
  it('TC-PLT01-012-S01 a changed or removed past entry is detected, by the verifier and by the scheduled check', async () => {
    const w = world();
    for (let i = 1; i <= 6; i += 1) await w.writer.record({ kind: 'action', what: `step ${i}`, result: 'applied', request: caller });
    expect(await w.verifier.verify('t-1')).toEqual({ ok: true, checked: 6 });

    const original = [...w.repo.rows];
    // changed entry
    w.repo.rows[2] = edit(original[2]!, { what: 'step 3 (rewritten)' });
    expect(await w.verifier.verify('t-1')).toMatchObject({ ok: false, entryId: 'e-3' });
    // removed entry
    w.repo.rows = original.filter((_, i) => i !== 3);
    expect(await w.verifier.verify('t-1')).toMatchObject({ ok: false, entryId: 'e-5', reason: 'broken-link' });
    // removed first entry
    w.repo.rows = original.slice(1);
    expect(await w.verifier.verify('t-1')).toMatchObject({ ok: false, reason: 'bad-start' });
    // rewritten with another hash (no key)
    w.repo.rows = original.map((e, i) => (i === 1 ? edit(e, { what: 'x', hash: 'f'.repeat(64) }) : i === 2 ? edit(e, { prev_hash: 'f'.repeat(64) }) : e));
    expect((await w.verifier.verify('t-1')).ok).toBe(false);

    // the scheduled job raises the alarm with the tenant only
    const alarms: { kind: string; detail?: unknown }[] = [];
    const job = new AuditChainCheck({ listTenantIds: async () => ['t-1'] }, { forTenant: async (_t, work) => work() }, w.verifier, { emit: (kind, detail) => { alarms.push({ kind, detail }); } });
    const report = await job.run();
    expect(report.broken).toHaveLength(1);
    expect(alarms).toEqual([{ kind: 'audit_chain_broken', detail: { tenant: 't-1' } }]);

    // the log only grows: no update or delete in the repository, and the table refuses them in the database
    expect(Object.getOwnPropertyNames(InMemoryAuditEntryRepository.prototype).filter((x) => /update|delete|remove|purge/i.test(x))).toEqual([]);
    const ran: string[] = [];
    await new CreateAuditEntryMigration().up({ async raw(sql: string) { ran.push(sql); } });
    expect(ran.join('\n')).toMatch(/BEFORE UPDATE OR DELETE ON audit_entry/);
    expect(ran.join('\n')).toMatch(/UNIQUE \(tenant_id, prev_hash\)/);
  });

  /**
   * @tc TC-PLT01-012-S02
   * @ac AC-US-PLT01-012-02
   * @owasp AC-SEC-PLT-55
   * Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written.
   */
  it('TC-PLT01-012-S02 sign-in, refusal, administrator action and privilege change each write an entry with who, what, when and result', async () => {
    const w = world();
    await w.writer.record({ kind: 'sign-in', what: 'sign-in', result: 'success', actorId: 'u-1', tenantId: 't-1' });
    await w.writer.record({ kind: 'sign-in', what: 'sign-in with a wrong password', result: 'failure', actorId: 'anonymous', tenantId: 't-1' });
    await w.writer.recordRefusal({ what: 'GET /admin refused', request: caller });
    await w.writer.record({ kind: 'privilege', what: 'role-granted editor for u-9', result: 'applied', request: caller });

    // an administrator action on a route marked @Audited is written for it, in the route's transaction
    const interceptor = new AuditInterceptor(w.writer, w.tx);
    await lastValueFrom(interceptor.intercept(ctx({ method: 'PUT', url: '/admin/prices?x=1', ...caller }), { handle: () => of({ ok: true }) } as CallHandler));

    // a session end (any reason) also leaves its entry through the same writer
    const sessions = new InMemorySessionRepository();
    await sessions.insert(Session.from({ id: 's-1', tenant_id: 't-1', owner_id: 'u-1', family_id: 'f-1', refresh_hash: 'a'.repeat(64), status: 'active', issued_at: '2026-12-27T10:00:00.000Z', last_seen_at: '2026-12-27T10:00:00.000Z', absolute_expires_at: '2026-12-27T18:00:00.000Z', ended_reason: null }));
    await new SessionEnd(sessions, w.writer as never, w.tx).end({ tenantId: 't-1', familyId: 'f-1' }, 'sign-out', 'u-1');

    const rows = w.repo.rows;
    expect(rows.map((r) => [r.kind, r.result])).toEqual([['sign-in', 'success'], ['sign-in', 'failure'], ['refusal', 'refused'], ['privilege', 'applied'], ['action', 'applied'], ['session-end', 'applied']]);
    for (const r of rows) {
      expect(r.actor_id).toBeTruthy();
      expect(r.what).toBeTruthy();
      expect(Number.isNaN(Date.parse(r.occurred_at))).toBe(false);
      expect(r.tenant_id).toBe('t-1');
    }
    expect(rows[4]!.what).toBe('change price list: PUT /admin/prices');
    expect(await w.verifier.verify('t-1')).toEqual({ ok: true, checked: 6 });

    // who comes from the verified caller, not from what the client sent
    await w.writer.record({ kind: 'action', what: 'x', result: 'applied', request: { ...caller, body: { actorId: 'evil', tenantId: 't-evil' } } as never });
    expect(w.repo.rows.at(-1)).toMatchObject({ actor_id: 'u-1', tenant_id: 't-1' });

    // a write that fails refuses the action, and the entry and the action commit or roll back together
    const broken = world();
    broken.repo.append = async () => { throw new Error('db down'); };
    await expect(broken.writer.record({ kind: 'action', what: 'x', result: 'applied', request: caller })).rejects.toBeInstanceOf(AuditWriteFailedException);
    const rollback = world();
    await expect(rollback.tx.run(async () => {
      await rollback.writer.record({ kind: 'action', what: 'first write', result: 'applied', request: caller });
      throw new Error('second write failed');
    })).rejects.toThrow('second write failed');
    expect(rollback.repo.rows).toEqual([]);

    // a secret in the text is masked before it is stored
    await w.writer.record({ kind: 'action', what: 'reset password=Hunter2xyz', result: 'applied', request: caller });
    expect(w.repo.rows.at(-1)!.what).not.toContain('Hunter2xyz');
  });
});
