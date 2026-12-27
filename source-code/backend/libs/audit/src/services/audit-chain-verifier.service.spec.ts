/**
 * @file    audit-chain-verifier.service.spec.ts
 * @module  Audit
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-05
 * @tc      TC-PLT01-012-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: when a past audit entry is changed or removed, the check finds the first entry that no longer fits the chain.
 */
import { describe, expect, it } from 'vitest';
import { LogMasker } from '@libs/common';
import { AuditEntry } from '../models/audit-entry.model.js';
import { InMemoryAuditEntryRepository } from '../repositories/audit-entry/in-memory.fakes.js';
import { AuditChainHasher } from './audit-chain-hasher.service.js';
import { AuditChainVerifier } from './audit-chain-verifier.service.js';
import { AuditContextBuilder } from './audit-context-builder.service.js';
import { AuditWriter } from './audit-writer.service.js';

const keys = { async getKey() { return Buffer.alloc(32, 5); } };
async function chain(count = 5, tenant = 't-1') {
  const repo = new InMemoryAuditEntryRepository();
  const hasher = new AuditChainHasher(keys);
  let t = Date.parse('2026-12-27T10:00:00.000Z');
  let n = 0;
  const writer = new AuditWriter(new AuditContextBuilder(), hasher, repo, new LogMasker(), () => (t += 1000), () => `id-${tenant}-${(n += 1)}`);
  for (let i = 1; i <= count; i += 1) await writer.record({ kind: 'action', what: `step ${i}`, result: 'applied', actorId: 'u-1', tenantId: tenant });
  return { repo, verifier: new AuditChainVerifier(repo, hasher) };
}
const edit = (e: AuditEntry, change: Partial<Record<string, unknown>>) => AuditEntry.from({ ...(e as unknown as Record<string, unknown>), ...change } as never);

describe('AuditChainVerifier.verify', () => {
  it('passes an untouched chain and says how many entries it checked', async () => {
    const { verifier } = await chain();
    expect(await verifier.verify('t-1')).toEqual({ ok: true, checked: 5 });
  });

  it('passes an empty tenant', async () => {
    const { verifier } = await chain(0);
    expect(await verifier.verify('t-1')).toEqual({ ok: true, checked: 0 });
  });

  it('finds a CHANGED entry: reports it as the first bad one', async () => {
    const { repo, verifier } = await chain();
    repo.rows[2] = edit(repo.rows[2]!, { what: 'step 3 (edited)' });
    const r = await verifier.verify('t-1');
    expect(r).toMatchObject({ ok: false, entryId: 'id-t-1-3', index: 2, reason: 'hash-mismatch' });
  });

  it('finds a changed actor, result, kind and time, one at a time', async () => {
    for (const change of [{ actor_id: 'someone-else' }, { result: 'refused' }, { kind: 'privilege' }, { occurred_at: '2026-12-27T10:00:02.500Z' }, { unit_id: 'unit-x' }]) {
      const { repo, verifier } = await chain();
      repo.rows[1] = edit(repo.rows[1]!, change);
      expect(await verifier.verify('t-1')).toMatchObject({ ok: false, entryId: 'id-t-1-2' });
    }
  });

  it('finds a REMOVED entry in the middle', async () => {
    const { repo, verifier } = await chain();
    repo.rows.splice(2, 1);
    expect(await verifier.verify('t-1')).toMatchObject({ ok: false, entryId: 'id-t-1-4', index: 2, reason: 'broken-link' });
  });

  it('finds a removed FIRST entry (the chain no longer starts at 64 zeros)', async () => {
    const { repo, verifier } = await chain();
    repo.rows.shift();
    expect(await verifier.verify('t-1')).toMatchObject({ ok: false, entryId: 'id-t-1-2', index: 0, reason: 'bad-start' });
  });

  it('finds an entry whose hash AND prev_hash were rewritten by someone without the key (the key is part of the hash)', async () => {
    const { repo, verifier } = await chain();
    const forged = edit(repo.rows[2]!, { what: 'step 3 (edited)', hash: 'f'.repeat(64) });
    repo.rows[2] = forged;
    repo.rows[3] = edit(repo.rows[3]!, { prev_hash: 'f'.repeat(64) });
    expect(await verifier.verify('t-1')).toMatchObject({ ok: false, entryId: 'id-t-1-3' });
  });

  it('checks only the window asked for, and trusts the first entry of a window that does not start at the beginning', async () => {
    const { repo, verifier } = await chain();
    const second = repo.rows[1]!.occurred_at;
    expect(await verifier.verify('t-1', { from: second })).toEqual({ ok: true, checked: 4 });
    repo.rows[3] = edit(repo.rows[3]!, { what: 'changed' });
    expect(await verifier.verify('t-1', { from: second })).toMatchObject({ ok: false, entryId: 'id-t-1-4' });
  });

  it('does not mix tenants', async () => {
    const { repo, verifier } = await chain(3, 't-1');
    const other = await chain(2, 't-2');
    repo.rows.push(...other.repo.rows);
    expect(await verifier.verify('t-1')).toEqual({ ok: true, checked: 3 });
    expect(await verifier.verify('t-2')).toEqual({ ok: true, checked: 2 });
  });
});

describe('AuditChainVerifier.verifyOnRead', () => {
  it('checks the entries a read is about to return, without a database call', async () => {
    const { repo, verifier } = await chain();
    expect(await verifier.verifyOnRead(repo.rows.slice(1, 4))).toEqual({ ok: true, checked: 3 });
    const page = [...repo.rows.slice(1, 4)];
    page[1] = edit(page[1]!, { what: 'changed' });
    expect(await verifier.verifyOnRead(page)).toMatchObject({ ok: false, entryId: 'id-t-1-3' });
  });

  it('finds an entry missing from the page it was given', async () => {
    const { repo, verifier } = await chain();
    expect(await verifier.verifyOnRead([repo.rows[0]!, repo.rows[2]!])).toMatchObject({ ok: false, entryId: 'id-t-1-3', reason: 'broken-link' });
  });
});
