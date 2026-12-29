/**
 * @file    database.int.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-08
 * @tc      TC-PLT01-009-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends the hash as a binding value, filters by tenant, and marks a link used in one
 * statement that only works while the link is unused.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { ResetLinkRepository } from './contract.js';
import { DatabaseResetLinkRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseResetLinkRepository(world.tenants);
const hex = () => (id() + id()).replaceAll('-', '');
const link = (tenant: string) => ({ id: id(), tenantId: tenant, accountId: id(), tokenHash: hex(), expiresAt: '2026-12-27T11:00:00.000Z', usedAt: null, createdAt: '2026-12-27T10:00:00.000Z' });
const given = async () => {
  const tenant = id();
  const made = link(tenant);
  await world.as(tenant, () => repo().save(made));
  world.seen.length = 0;
  return { tenant, made };
};

describe('DatabaseResetLinkRepository', () => {
  it('is a ResetLinkRepository', () => {
    expect(repo()).toBeInstanceOf(ResetLinkRepository);
  });

  it('save inserts with every value as a binding (the hash is not in the SQL text)', async () => {
    const tenant = id();
    const made = link(tenant);
    await world.as(tenant, () => repo().save(made));
    expect(world.seen[0]!.sql).toContain('insert into reset_link');
    expect(world.seen[0]!.sql).not.toContain(made.tokenHash);
    expect(world.seen[0]!.bindings).toHaveLength(7);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([made.id, tenant, made.accountId, made.tokenHash, made.expiresAt, null, made.createdAt]));
    expect((await world.read(tenant, 'select token_hash from reset_link'))[0]!.token_hash).toBe(made.tokenHash);
  });

  it('findByHash filters by tenant and hash and returns the record', async () => {
    const { tenant, made } = await given();
    expect(await world.as(tenant, () => repo().findByHash(tenant, made.tokenHash))).toEqual(made);
    expect(world.seen[0]!.sql).toContain('tenant_id = ? and token_hash = ?');
    const hostile = "x'; drop table reset_link;--";
    expect(await world.as(tenant, () => repo().findByHash(tenant, hostile))).toBeUndefined();
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(id(), () => repo().findByHash(tenant, made.tokenHash))).toBeUndefined();
  });

  it('findByHash gives undefined when there is no row', async () => {
    const tenant = id();
    expect(await world.as(tenant, () => repo().findByHash(tenant, hex()))).toBeUndefined();
  });

  it('markUsed works only while the link is unused, and says whether this call used it', async () => {
    const { tenant, made } = await given();
    const used = '2026-12-27T10:30:00.000Z';
    expect(await world.as(tenant, () => repo().markUsed(tenant, made.id, used))).toBe(true);
    expect(world.seen[0]!.sql).toMatch(/^update reset_link set used_at = \? where .*used_at is null/);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([used, tenant, made.id]));
    expect(await world.as(tenant, () => repo().markUsed(tenant, made.id, '2026-12-27T10:40:00.000Z'))).toBe(false);
    expect((await world.read(tenant, 'select used_at from reset_link'))[0]!.used_at.toISOString()).toBe(used);
    expect(await world.as(tenant, () => repo().markUsed(tenant, id(), used))).toBe(false);
  });
});
