/**
 * @file    database.int.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, filters by tenant first and closes a registration with one conditional update.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { withParents } from '../../../../../tests/integration/parents.world.js';
import { RegistrationRepository } from './contract.js';
import { DatabaseRegistrationRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseRegistrationRepository(world.tenants));
const row = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, handle_hash: id(), dealer_id: id(), device_kind: 'phone', language: 'en', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', mobile_hash: id(), customer_id: null, status: 'new', created_at: '2026-12-27T10:00:00.000Z', ...over }) as never as any;
const given = async (over: Record<string, unknown> = {}) => {
  const tenant = id();
  const made = row(tenant, over);
  await world.as(tenant, () => repo().insert(tenant, made));
  world.seen.length = 0;
  return { tenant, made };
};
const stored = async (tenant: string) => (await world.read(tenant, 'select * from registration'))[0]!;

describe('DatabaseRegistrationRepository', () => {
  it('is a RegistrationRepository', () => {
    expect(repo()).toBeInstanceOf(RegistrationRepository);
  });

  it('insert uses twelve bindings and gives the stored row; a row for another tenant is refused', async () => {
    const tenant = id();
    const made = row(tenant);
    const out = await world.as(tenant, () => repo().insert(tenant, made));
    expect(out.created_at).toBe('2026-12-27T10:00:00.000Z');
    expect(world.seen[0]!.sql).toContain('insert into registration');
    expect(world.seen[0]!.sql).toContain('returning');
    expect(world.seen[0]!.bindings).toHaveLength(12);
    await expect(world.as(tenant, () => repo().insert(id(), made))).rejects.toThrow(/another tenant/);
  });

  it('findByHandleHash and findOpenByMobileHash filter by tenant first, with bindings, and give a row or nothing', async () => {
    const hostile = "x'; drop table registration;--";
    const { tenant, made } = await given({ handle_hash: hostile });
    await world.as(tenant, async () => {
      expect((await repo().findByHandleHash(tenant, hostile))?.id).toBe(made.id);
      expect((await repo().findOpenByMobileHash(tenant, made.mobile_hash))?.id).toBe(made.id);
    });
    expect(world.seen[0]!.sql).toContain('tenant_id = ? and handle_hash = ?');
    expect(world.seen[0]!.sql).not.toContain('drop table');
    expect(world.seen[1]!.sql).toMatch(/tenant_id = \? and mobile_hash = \? and not status = \?/);
    await world.as(tenant, async () => {
      expect(await repo().findByHandleHash(tenant, 'x')).toBeUndefined();
      expect(await repo().findOpenByMobileHash(tenant, 'x')).toBeUndefined();
      await repo().markUsed(tenant, made.id, null);
      expect(await repo().findOpenByMobileHash(tenant, made.mobile_hash)).toBeUndefined();
    });
  });

  it('markUsed is one conditional update that holds the expected state and keeps the customer when none is given', async () => {
    const customer = id();
    const { tenant, made } = await given({ customer_id: customer });
    expect(await world.as(tenant, () => repo().markUsed(tenant, made.id, null))).toBe(1);
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toContain('coalesce(?, customer_id)');
    expect([(await stored(tenant)).status, (await stored(tenant)).customer_id]).toEqual(['used', customer]);
    expect(await world.as(tenant, () => repo().markUsed(tenant, made.id, id()))).toBe(0);
    const next = await given();
    const theirs = id();
    expect(await world.as(next.tenant, () => repo().markUsed(next.tenant, next.made.id, theirs))).toBe(1);
    expect((await stored(next.tenant)).customer_id).toBe(theirs);
  });
});
