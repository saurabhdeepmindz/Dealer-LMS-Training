/**
 * @file    database.int.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-02
 * @tc      TC-PLT01-009-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository counts in one statement, filters by tenant, and builds nothing from text.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { SignInAttemptStateRepository } from './contract.js';
import { DatabaseSignInAttemptStateRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseSignInAttemptStateRepository(world.tenants);
const at = (m: number) => `2026-12-27T10:${String(m).padStart(2, '0')}:00.000Z`;
const fail = (tenant: string, account: string, m: number) => world.as(tenant, () => repo().increment({ tenantId: tenant, accountId: account, at: at(m), windowStart: at(0), maxFailures: 3, lockedUntil: at(32) }));

describe('DatabaseSignInAttemptStateRepository', () => {
  it('is a SignInAttemptStateRepository', () => {
    expect(repo()).toBeInstanceOf(SignInAttemptStateRepository);
  });

  it('increment is one insert-or-update with the values as bindings only, and returns the row', async () => {
    const tenant = id();
    const account = id();
    expect((await fail(tenant, account, 1)).failed_count).toBe(1);
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toMatch(/^insert into sign_in_attempt_state .* on conflict \(tenant_id, account_id\) do update set failed_count = /);
    expect(world.seen[0]!.sql).toContain('returning');
    expect(world.seen[0]!.sql).not.toContain(account);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([tenant, account, at(1), at(0), 3, at(32)]));
    expect((await fail(tenant, account, 2)).locked_until).toBeNull();
    const third = await fail(tenant, account, 3);
    expect([third.failed_count, third.locked_until, third.last_failed_at]).toEqual([3, at(32), at(3)]);
    const later = await world.as(tenant, () => repo().increment({ tenantId: tenant, accountId: account, at: at(50), windowStart: at(40), maxFailures: 3, lockedUntil: at(59) }));
    expect([later.failed_count, later.locked_until]).toEqual([1, at(32)]);
  });

  it('increment fails when the database gives no row back', async () => {
    await world.owner('create or replace function swallow() returns trigger language plpgsql as $$ begin return null; end $$');
    await world.owner('create trigger swallow_attempt before insert on sign_in_attempt_state for each row execute function swallow()');
    try {
      await expect(fail(id(), id(), 1)).rejects.toThrow(/no row/);
    } finally {
      await world.owner('drop trigger swallow_attempt on sign_in_attempt_state');
    }
  });

  it('find and reset filter by tenant and account', async () => {
    const tenant = id();
    const account = id();
    await fail(tenant, account, 1);
    world.seen.length = 0;
    expect((await world.as(tenant, () => repo().find(tenant, account)))?.failed_count).toBe(1);
    await world.as(id(), () => repo().reset(tenant, account));
    expect((await world.as(tenant, () => repo().find(tenant, account)))?.failed_count).toBe(1);
    await world.as(tenant, () => repo().reset(tenant, account));
    expect(await world.as(tenant, () => repo().find(tenant, account))).toBeUndefined();
    expect(world.seen[0]!.sql).toContain('tenant_id = ? and account_id = ?');
    expect(world.seen[1]!.sql).toMatch(/^delete from sign_in_attempt_state where/);
    expect(world.seen[1]!.bindings).toEqual([tenant, account]);
  });

  it('find gives undefined when there is no row', async () => {
    const tenant = id();
    expect(await world.as(tenant, () => repo().find(tenant, id()))).toBeUndefined();
  });
});
