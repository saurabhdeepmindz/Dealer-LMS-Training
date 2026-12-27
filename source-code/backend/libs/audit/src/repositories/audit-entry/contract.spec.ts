/**
 * @file    contract.spec.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: AuditEntryRepository: the in-memory fake keeps the same promises as the database (append only, chain per tenant, ordered range).
 */
import { describe, expect, it } from 'vitest';
import { AuditEntry } from '../../models/audit-entry.model.js';
import { AuditEntryRepository } from './contract.js';
import { InMemoryAuditEntryRepository } from './in-memory.fakes.js';

const GEN = '0'.repeat(64);
const make = (over: Record<string, unknown> = {}) =>
  AuditEntry.from({
    id: 'a-1', tenant_id: 't-1', unit_id: null, kind: 'action', actor_id: 'u-1', what: 'did it', result: 'applied',
    occurred_at: '2026-12-27T10:00:00.000Z', prev_hash: GEN, hash: 'a'.repeat(64), ...over,
  } as never);

describe('AuditEntryRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryAuditEntryRepository()).toBeInstanceOf(AuditEntryRepository);
  });

  it('has no update or delete in its contract (append only)', () => {
    const names = Object.getOwnPropertyNames(AuditEntryRepository.prototype).concat(Object.getOwnPropertyNames(InMemoryAuditEntryRepository.prototype));
    expect(names.filter((n) => /update|delete|remove|purge|clear/i.test(n))).toEqual([]);
  });

  it('lastHash is 64 zeros for a tenant with no entry, then the hash of the newest entry of that tenant only', async () => {
    const repo = new InMemoryAuditEntryRepository();
    expect(await repo.lastHash('t-1')).toBe(GEN);
    await repo.append(make());
    await repo.append(make({ id: 'a-2', occurred_at: '2026-12-27T10:00:01.000Z', prev_hash: 'a'.repeat(64), hash: 'b'.repeat(64) }));
    await repo.append(make({ id: 'x-1', tenant_id: 't-2', hash: 'c'.repeat(64) }));
    expect(await repo.lastHash('t-1')).toBe('b'.repeat(64));
    expect(await repo.lastHash('t-2')).toBe('c'.repeat(64));
    expect((await repo.last('t-1'))?.id).toBe('a-2');
  });

  it('refuses a repeated id and an entry whose previous hash is not the tenant\'s last hash (the chain cannot fork)', async () => {
    const repo = new InMemoryAuditEntryRepository();
    await repo.append(make());
    await expect(repo.append(make())).rejects.toThrow(/already/);
    await expect(repo.append(make({ id: 'a-3', prev_hash: 'f'.repeat(64), hash: 'd'.repeat(64) }))).rejects.toThrow(/chain/);
  });

  it('range gives the entries of one tenant in time order, with optional start, end and limit', async () => {
    const repo = new InMemoryAuditEntryRepository();
    await repo.append(make());
    await repo.append(make({ id: 'a-2', occurred_at: '2026-12-27T10:00:01.000Z', prev_hash: 'a'.repeat(64), hash: 'b'.repeat(64) }));
    await repo.append(make({ id: 'a-3', occurred_at: '2026-12-27T10:00:02.000Z', prev_hash: 'b'.repeat(64), hash: 'c'.repeat(64) }));
    await repo.append(make({ id: 'x-1', tenant_id: 't-2', hash: 'e'.repeat(64) }));
    expect((await repo.range('t-1')).map((e) => e.id)).toEqual(['a-1', 'a-2', 'a-3']);
    expect((await repo.range('t-1', { from: '2026-12-27T10:00:01.000Z' })).map((e) => e.id)).toEqual(['a-2', 'a-3']);
    expect((await repo.range('t-1', { to: '2026-12-27T10:00:01.000Z' })).map((e) => e.id)).toEqual(['a-1', 'a-2']);
    expect((await repo.range('t-1', { limit: 2 })).map((e) => e.id)).toEqual(['a-1', 'a-2']);
  });
});
