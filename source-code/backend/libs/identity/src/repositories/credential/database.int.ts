/**
 * @file    database.int.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends the hash only as a binding value, filters by tenant, and builds nothing from text.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { Credential } from '../../models/credential.model.js';
import { CredentialRepository } from './contract.js';
import { DatabaseCredentialRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseCredentialRepository(world.tenants);
const HASH = '$argon2id$v=19$m=64,t=1,p=1$c2FsdA$aGFzaA';
const make = (tenant: string, over: Record<string, unknown> = {}) => Credential.from({ id: id(), tenant_id: tenant, owner_id: id(), kind: 'password', hash: HASH, algorithm: 'argon2id', created_at: '2026-12-27T10:00:00.000Z', ...over } as never);

describe('DatabaseCredentialRepository', () => {
  it('is a CredentialRepository', () => {
    expect(repo()).toBeInstanceOf(CredentialRepository);
  });

  it('save inserts with every value as a binding (the hash is not in the SQL text)', async () => {
    const tenant = id();
    const c = make(tenant);
    await world.as(tenant, () => repo().save(c));
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toContain('insert into credential');
    expect(world.seen[0]!.sql).not.toContain('argon2id');
    expect(world.seen[0]!.bindings).toHaveLength(7);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([c.id, tenant, c.owner_id, 'password', c.hash, 'argon2id', c.created_at]));
    expect((await world.read(tenant, 'select hash from credential'))[0]!.hash).toBe(HASH);
  });

  it('findByOwner filters by tenant, owner and kind, newest first, one row', async () => {
    const tenant = id();
    const owner = id();
    const older = make(tenant, { owner_id: owner, created_at: '2026-12-26T10:00:00.000Z' });
    const newer = make(tenant, { owner_id: owner });
    await world.as(tenant, async () => { await repo().save(older); await repo().save(newer); });
    world.seen.length = 0;
    const found = await world.as(tenant, () => repo().findByOwner(tenant, owner, 'password'));
    expect(found?.id).toBe(newer.id);
    expect(found?.created_at).toBe('2026-12-27T10:00:00.000Z');
    expect(world.seen[0]!.sql).toMatch(/order by created_at desc limit \?/);
    expect(world.seen[0]!.bindings).toEqual([tenant, owner, 'password', 1]);
    await expect(world.as(tenant, () => repo().findByOwner(tenant, "u-1'; drop table credential;--", 'password'))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(id(), () => repo().findByOwner(tenant, owner, 'password'))).toBeUndefined();
  });

  it('findByOwner gives undefined when there is no row', async () => {
    const tenant = id();
    expect(await world.as(tenant, () => repo().findByOwner(tenant, id(), 'token'))).toBeUndefined();
  });

  it('save reports a database refusal (such as a repeated id) to the caller', async () => {
    const tenant = id();
    const c = make(tenant);
    await world.as(tenant, () => repo().save(c));
    await expect(world.as(tenant, () => repo().save(c))).rejects.toThrow(/duplicate key/);
  });
});
