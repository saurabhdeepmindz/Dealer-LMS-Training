/**
 * @file    audit-chain-hasher.service.spec.ts
 * @module  Audit
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-04
 * @tc      TC-PLT01-012-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: each audit entry's hash covers the previous hash and every field of the entry, keyed with a key from the key
 * service, so changing or removing a past entry breaks every hash after it.
 */
import { describe, expect, it } from 'vitest';
import { AuditChainHasher, GENESIS_HASH } from './audit-chain-hasher.service.js';

const keys = { async getKey(name: string) { if (name !== 'audit-chain') throw new Error('wrong key name'); return Buffer.alloc(32, 7); } };
const fields = { id: 'a-1', tenantId: 't-1', unitId: null, kind: 'action', actorId: 'u-1', what: 'changed price list', result: 'applied', occurredAt: '2026-12-27T10:00:00.000Z' };

describe('AuditChainHasher.link', () => {
  it('gives a 64-character hex hash, the same for the same input', async () => {
    const h = new AuditChainHasher(keys);
    const a = await h.link(GENESIS_HASH, fields);
    expect(a).toMatch(/^[0-9a-f]{64}$/);
    expect(await h.link(GENESIS_HASH, fields)).toBe(a);
  });

  it('starts from 64 zeros', () => {
    expect(GENESIS_HASH).toBe('0'.repeat(64));
  });

  it('changes when the previous hash or any field changes', async () => {
    const h = new AuditChainHasher(keys);
    const base = await h.link(GENESIS_HASH, fields);
    expect(await h.link('1'.repeat(64), fields)).not.toBe(base);
    for (const [k, v] of Object.entries({ id: 'a-2', tenantId: 't-2', unitId: 'u9', kind: 'refusal', actorId: 'u-2', what: 'changed price lis', result: 'refused', occurredAt: '2026-12-27T10:00:00.001Z' })) {
      expect(await h.link(GENESIS_HASH, { ...fields, [k]: v })).not.toBe(base);
    }
  });

  it('cannot be confused by moving text between fields (what and actor)', async () => {
    const h = new AuditChainHasher(keys);
    const a = await h.link(GENESIS_HASH, { ...fields, actorId: 'ab', what: 'c' });
    const b = await h.link(GENESIS_HASH, { ...fields, actorId: 'a', what: 'bc' });
    expect(a).not.toBe(b);
  });

  it('is keyed: another key gives another hash, so a copy of the code cannot recompute the chain', async () => {
    const other = new AuditChainHasher({ async getKey() { return Buffer.alloc(32, 8); } });
    expect(await other.link(GENESIS_HASH, fields)).not.toBe(await new AuditChainHasher(keys).link(GENESIS_HASH, fields));
  });

  it('refuses a previous hash that is not 64 hex characters, a missing field, and a key under 32 bytes', async () => {
    const h = new AuditChainHasher(keys);
    await expect(h.link('short', fields)).rejects.toThrow(/hash/);
    await expect(h.link(GENESIS_HASH, { ...fields, what: '' })).rejects.toThrow();
    await expect(new AuditChainHasher({ async getKey() { return Buffer.alloc(4); } }).link(GENESIS_HASH, fields)).rejects.toThrow(/key/);
  });
});
