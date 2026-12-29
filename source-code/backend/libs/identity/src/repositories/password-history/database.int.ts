/**
 * @file    database.int.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-06
 * @tc      TC-PLT01-009-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends the hash only as a binding value, filters by tenant and account, and builds nothing from text.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { PasswordHistoryRepository } from './contract.js';
import { DatabasePasswordHistoryRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabasePasswordHistoryRepository(world.tenants);

describe('DatabasePasswordHistoryRepository', () => {
  it('is a PasswordHistoryRepository', () => {
    expect(repo()).toBeInstanceOf(PasswordHistoryRepository);
  });

  it('recent filters by tenant and account, newest first, with the limit as a binding', async () => {
    const tenant = id();
    const account = id();
    await world.as(tenant, async () => {
      for (const [hash, day] of [['h1', 1], ['h2', 2], ['h0', 0]] as const) await repo().add({ id: id(), tenantId: tenant, accountId: account, hash, createdAt: `2026-12-0${day + 1}T00:00:00.000Z` });
    });
    world.seen.length = 0;
    expect(await world.as(tenant, () => repo().recent(tenant, account, 2))).toEqual(['h2', 'h1']);
    expect(world.seen[0]!.sql).toMatch(/order by created_at desc limit \?/);
    expect(world.seen[0]!.bindings).toEqual([tenant, account, 2]);
    await expect(world.as(tenant, () => repo().recent(tenant, "a1'; drop table password_history;--", 5))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(id(), () => repo().recent(tenant, account, 5))).toEqual([]);
  });

  it('add inserts with every value as a binding (the hash is not in the SQL text)', async () => {
    const tenant = id();
    const entry = { id: id(), tenantId: tenant, accountId: id(), hash: '$argon2id$v=19$abc', createdAt: '2026-12-27T10:00:00.000Z' };
    await world.as(tenant, () => repo().add(entry));
    expect(world.seen[0]!.sql).toContain('insert into password_history');
    expect(world.seen[0]!.sql).not.toContain('argon2id');
    expect(world.seen[0]!.bindings).toHaveLength(5);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([entry.id, tenant, entry.accountId, entry.hash, entry.createdAt]));
    expect((await world.read(tenant, 'select password_hash from password_history'))[0]!.password_hash).toBe(entry.hash);
  });
});
