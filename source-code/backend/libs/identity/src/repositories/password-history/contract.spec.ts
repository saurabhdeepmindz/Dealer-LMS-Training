/**
 * @file    contract.spec.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-06
 * @tc      TC-PLT01-009-S02
 * @ac      AC-US-PLT01-009-02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: PasswordHistoryRepository gives back the newest hashes first, only for the right tenant and account, and keeps
 * hashes only; the in-memory fake behaves the way the database does.
 */
import { describe, expect, it } from 'vitest';
import { PasswordHistoryRepository } from './contract.js';
import { InMemoryPasswordHistoryRepository } from './in-memory.fakes.js';

const entry = (id: string, day: number, over: Record<string, unknown> = {}) => ({ id, tenantId: 't1', accountId: 'a1', hash: `hash-${id}`, createdAt: new Date(Date.UTC(2026, 11, day)).toISOString(), ...over });

describe('PasswordHistoryRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryPasswordHistoryRepository()).toBeInstanceOf(PasswordHistoryRepository);
  });

  it('gives nothing before a first password is added', async () => {
    expect(await new InMemoryPasswordHistoryRepository().recent('t1', 'a1', 5)).toEqual([]);
  });

  it('gives the newest hashes first, at most the limit', async () => {
    const repo = new InMemoryPasswordHistoryRepository();
    await repo.add(entry('p1', 1));
    await repo.add(entry('p3', 3));
    await repo.add(entry('p2', 2));
    expect(await repo.recent('t1', 'a1', 2)).toEqual(['hash-p3', 'hash-p2']);
    expect(await repo.recent('t1', 'a1', 10)).toEqual(['hash-p3', 'hash-p2', 'hash-p1']);
    expect(await repo.recent('t1', 'a1', 0)).toEqual([]);
  });

  it('keeps tenants and accounts apart', async () => {
    const repo = new InMemoryPasswordHistoryRepository();
    await repo.add(entry('p1', 1));
    expect(await repo.recent('t2', 'a1', 5)).toEqual([]);
    expect(await repo.recent('t1', 'a2', 5)).toEqual([]);
  });

  it('refuses a repeated id', async () => {
    const repo = new InMemoryPasswordHistoryRepository();
    await repo.add(entry('p1', 1));
    await expect(repo.add(entry('p1', 2))).rejects.toThrow(/already/);
  });
});
