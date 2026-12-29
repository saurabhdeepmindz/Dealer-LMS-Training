/**
 * @file    database.int.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-10
 * @tc      TC-PLT01-009-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository filters by tenant and account with bindings only, and reads a reference, not a secret.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { SecondStepSecretRepository } from './contract.js';
import { DatabaseSecondStepSecretRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseSecondStepSecretRepository(world.tenants);

describe('DatabaseSecondStepSecretRepository', () => {
  it('is a SecondStepSecretRepository', () => {
    expect(repo()).toBeInstanceOf(SecondStepSecretRepository);
  });

  it('find filters by tenant and account with bindings and returns the reference', async () => {
    const tenant = id();
    const account = id();
    await world.read(tenant, 'insert into second_step_secret (tenant_id, account_id, secret_ref, enrolled_at) values (?, ?, ?, ?) returning 1', [tenant, account, 'key-ref-1', '2026-12-27T10:00:00.000Z']);
    const found = await world.as(tenant, () => repo().find(tenant, account));
    expect(found).toEqual({ tenantId: tenant, accountId: account, secretRef: 'key-ref-1', enrolledAt: '2026-12-27T10:00:00.000Z' });
    expect(world.seen[0]!.sql).toContain('tenant_id = ? and account_id = ?');
    await expect(world.as(tenant, () => repo().find(tenant, "a1'; drop table x;--"))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(id(), () => repo().find(tenant, account))).toBeUndefined();
  });

  it('find gives undefined when there is no row', async () => {
    const tenant = id();
    expect(await world.as(tenant, () => repo().find(tenant, id()))).toBeUndefined();
  });
});
