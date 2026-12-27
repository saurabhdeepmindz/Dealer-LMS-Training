/**
 * @file    contract.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-08
 * @tc      TC-PLT01-009-S02
 * @ac      AC-US-PLT01-009-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: ResetLinkRepository keeps the hash of a link only, finds it by hash in the right tenant, and lets one call and
 * one call only mark it used; the in-memory fake behaves the way the database does.
 */
import { describe, expect, it } from 'vitest';
import { ResetLinkRepository } from './contract.js';
import { InMemoryResetLinkRepository } from './in-memory.fakes.js';

const link = (over: Record<string, unknown> = {}) => ({ id: 'r1', tenantId: 't1', accountId: 'a1', tokenHash: 'h'.repeat(64), expiresAt: '2026-12-27T11:00:00.000Z', usedAt: null, createdAt: '2026-12-27T10:00:00.000Z', ...over });

describe('ResetLinkRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryResetLinkRepository()).toBeInstanceOf(ResetLinkRepository);
  });

  it('finds a saved link by hash in its tenant only', async () => {
    const repo = new InMemoryResetLinkRepository();
    await repo.save(link());
    expect((await repo.findByHash('t1', 'h'.repeat(64)))?.id).toBe('r1');
    expect(await repo.findByHash('t2', 'h'.repeat(64))).toBeUndefined();
    expect(await repo.findByHash('t1', 'x'.repeat(64))).toBeUndefined();
  });

  it('marks a link used once: the first call wins, the second and a call for another tenant do not', async () => {
    const repo = new InMemoryResetLinkRepository();
    await repo.save(link());
    expect(await repo.markUsed('t2', 'r1', 'now')).toBe(false);
    expect(await repo.markUsed('t1', 'r1', '2026-12-27T10:05:00.000Z')).toBe(true);
    expect(await repo.markUsed('t1', 'r1', '2026-12-27T10:06:00.000Z')).toBe(false);
    expect((await repo.findByHash('t1', 'h'.repeat(64)))?.usedAt).toBe('2026-12-27T10:05:00.000Z');
  });

  it('gives false for a link that does not exist', async () => {
    expect(await new InMemoryResetLinkRepository().markUsed('t1', 'nope', 'now')).toBe(false);
  });

  it('refuses a repeated id and a repeated hash', async () => {
    const repo = new InMemoryResetLinkRepository();
    await repo.save(link());
    await expect(repo.save(link({ tokenHash: 'z'.repeat(64) }))).rejects.toThrow(/id is already/);
    await expect(repo.save(link({ id: 'r2' }))).rejects.toThrow(/hash is already/);
  });
});
