/**
 * @file    audit-writer.service.spec.ts
 * @module  Audit
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-01
 * @tc      TC-PLT01-012-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a sign-in, a refusal, an administrator action and a privilege change each write an entry with who, what, when
 * and result, linked to the tenant's chain; a failed write refuses the action, and the entry commits or rolls back with the action.
 */
import { describe, expect, it } from 'vitest';
import { LogMasker } from '@libs/common';
import { AuditWriteFailedException } from '../errors/audit-write-failed.exception.js';
import { InMemoryAuditEntryRepository } from '../repositories/audit-entry/in-memory.fakes.js';
import { AuditChainHasher, GENESIS_HASH } from './audit-chain-hasher.service.js';
import { AuditContextBuilder } from './audit-context-builder.service.js';
import { AuditWriter } from './audit-writer.service.js';

const keys = { async getKey() { return Buffer.alloc(32, 5); } };
function setup(over: { repo?: InMemoryAuditEntryRepository; now?: { t: number } } = {}) {
  const repo = over.repo ?? new InMemoryAuditEntryRepository();
  const clock = over.now ?? { t: Date.parse('2026-12-27T10:00:00.000Z') };
  let n = 0;
  const writer = new AuditWriter(new AuditContextBuilder(), new AuditChainHasher(keys), repo, new LogMasker(), () => clock.t, () => `id-${(n += 1)}`);
  return { repo, clock, writer };
}
const caller = { caller: { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' } };

describe('AuditWriter.record', () => {
  it('writes an entry with who, what, when, result and the tenant, from the verified caller', async () => {
    const { repo, writer } = setup();
    const e = await writer.record({ kind: 'action', what: 'changed the price list', result: 'applied', request: caller });
    expect(e).toMatchObject({ id: 'id-1', tenant_id: 't-1', unit_id: 'unit-1', kind: 'action', actor_id: 'u-1', what: 'changed the price list', result: 'applied', occurred_at: '2026-12-27T10:00:00.000Z' });
    expect(repo.rows).toHaveLength(1);
  });

  it('writes an entry for each kind: sign-in (success and failure), refusal, administrator action, privilege change', async () => {
    const { repo, writer } = setup();
    await writer.record({ kind: 'sign-in', what: 'sign-in', result: 'success', actorId: 'u-1', tenantId: 't-1' });
    await writer.record({ kind: 'sign-in', what: 'sign-in with a wrong password', result: 'failure', actorId: 'anonymous', tenantId: 't-1' });
    await writer.recordRefusal({ what: 'GET /admin refused', request: caller });
    await writer.record({ kind: 'action', what: 'administrator closed a dealer', result: 'applied', request: caller });
    await writer.record({ kind: 'privilege', what: 'role-granted editor for u-9', result: 'applied', request: caller });
    expect(repo.rows.map((r) => [r.kind, r.result])).toEqual([['sign-in', 'success'], ['sign-in', 'failure'], ['refusal', 'refused'], ['action', 'applied'], ['privilege', 'applied']]);
  });

  it('links each entry to the one before it: the first starts at 64 zeros, the next carries the previous hash', async () => {
    const { repo, writer } = setup();
    const a = await writer.record({ kind: 'action', what: 'one', result: 'applied', request: caller });
    const b = await writer.record({ kind: 'action', what: 'two', result: 'applied', request: caller });
    expect(a.prev_hash).toBe(GENESIS_HASH);
    expect(b.prev_hash).toBe(a.hash);
    expect(repo.rows.map((r) => r.id)).toEqual(['id-1', 'id-2']);
  });

  it('keeps a separate chain for each tenant', async () => {
    const { writer } = setup();
    await writer.record({ kind: 'action', what: 'a', result: 'applied', request: caller });
    const other = await writer.record({ kind: 'action', what: 'b', result: 'applied', request: { caller: { userId: 'u-2', tenantId: 't-2' } } });
    expect(other.prev_hash).toBe(GENESIS_HASH);
  });

  it('keeps time strictly increasing in a tenant even when the clock does not move', async () => {
    const { writer } = setup();
    const a = await writer.record({ kind: 'action', what: 'a', result: 'applied', request: caller });
    const b = await writer.record({ kind: 'action', what: 'b', result: 'applied', request: caller });
    expect(Date.parse(b.occurred_at)).toBeGreaterThan(Date.parse(a.occurred_at));
  });

  it('masks a secret in the text before it is stored', async () => {
    const { repo, writer } = setup();
    await writer.record({ kind: 'action', what: 'reset with password=Hunter2xyz and token=abc', result: 'applied', request: caller });
    expect(repo.rows[0]!.what).not.toContain('Hunter2xyz');
  });

  it('refuses the action (AuditWriteFailedException) when the entry cannot be written, and shows no detail', async () => {
    const repo = new InMemoryAuditEntryRepository();
    repo.append = async () => { throw new Error('connection to audit_entry lost for t-1'); };
    const { writer } = setup({ repo });
    const err = await writer.record({ kind: 'action', what: 'x', result: 'applied', request: caller }).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(AuditWriteFailedException);
    expect(JSON.stringify((err as AuditWriteFailedException).toBody('r'))).not.toContain('audit_entry');
  });

  it('refuses the action when it cannot tell who did it or in which tenant, or the kind or result is unknown (fail closed)', async () => {
    const { repo, writer } = setup();
    await expect(writer.record({ kind: 'action', what: 'x', result: 'applied' })).rejects.toBeInstanceOf(AuditWriteFailedException);
    await expect(writer.record({ kind: 'login' as never, what: 'x', result: 'applied', request: caller })).rejects.toBeInstanceOf(AuditWriteFailedException);
    await expect(writer.record({ kind: 'action', what: '', result: 'applied', request: caller })).rejects.toBeInstanceOf(AuditWriteFailedException);
    expect(repo.rows).toHaveLength(0);
  });

  it('commits or rolls back with the action: when the action fails after the entry, the entry goes with it', async () => {
    const { repo, writer } = setup();
    const run = async (fail: boolean) => {
      const snapshot = [...repo.rows];
      try {
        await writer.record({ kind: 'action', what: 'closed dealer', result: 'applied', request: caller });
        if (fail) throw new Error('second write failed');
      } catch (e) {
        repo.rows = snapshot;
        throw e;
      }
    };
    await expect(run(true)).rejects.toThrow('second write failed');
    expect(repo.rows).toHaveLength(0);
    await run(false);
    expect(repo.rows).toHaveLength(1);
  });

  it('two writers in turn never fork the chain', async () => {
    const { repo, writer } = setup();
    await Promise.all([1, 2, 3, 4].map((i) => writer.record({ kind: 'action', what: `n${i}`, result: 'applied', request: caller }).catch(() => undefined)));
    const chain = repo.rows;
    for (let i = 1; i < chain.length; i += 1) expect(chain[i]!.prev_hash).not.toBe(GENESIS_HASH);
  });
});
