/**
 * @file    database.int.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, filters by tenant first and changes the language with one conditional update.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { CustomerRepository } from './contract.js';
import { DatabaseCustomerRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseCustomerRepository(world.tenants);
const row = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, customer_code: `CUS-${id()}`, dealer_id: id(), name_encrypted: 'v1:abc', mobile_encrypted: 'v1:def', mobile_hash: `hash-${id()}`, language: 'en', created_at: '2026-12-27T10:00:00.000Z', ...over }) as never as any;
const given = async (over: Record<string, unknown> = {}) => {
  const tenant = id();
  const made = row(tenant, over);
  await world.as(tenant, () => repo().insert(tenant, made));
  world.seen.length = 0;
  return { tenant, made };
};

describe('DatabaseCustomerRepository', () => {
  it('is a CustomerRepository', () => {
    expect(repo()).toBeInstanceOf(CustomerRepository);
  });

  it('findByMobileHash filters by tenant and hash with bindings, gives the customer or nothing', async () => {
    const hostile = "x'; drop table customer;--";
    const { tenant, made } = await given({ mobile_hash: hostile });
    const found = await world.as(tenant, () => repo().findByMobileHash(tenant, hostile));
    expect(found).toMatchObject({ id: made.id, mobile_hash: hostile, created_at: '2026-12-27T10:00:00.000Z' });
    expect(world.seen[0]!.sql).toContain('tenant_id = ? and mobile_hash = ?');
    expect(world.seen[0]!.sql).not.toContain('drop table');
    expect(world.seen[0]!.bindings.slice(0, 2)).toEqual([tenant, hostile]);
    expect(await world.as(tenant, () => repo().findByMobileHash(tenant, 'h'))).toBeUndefined();
    expect(await world.as(id(), () => repo().findByMobileHash(tenant, hostile))).toBeUndefined();
  });

  it('findById filters by tenant and id', async () => {
    const { tenant, made } = await given();
    expect((await world.as(tenant, () => repo().findById(tenant, made.id)))?.id).toBe(made.id);
    expect(world.seen[0]!.sql).toContain('tenant_id = ? and id = ?');
    expect(await world.as(tenant, () => repo().findById(tenant, id()))).toBeUndefined();
  });

  it('insert uses nine bindings, takes the tenant from the caller argument only and refuses a row of another tenant', async () => {
    const tenant = id();
    const made = row(tenant);
    const out = await world.as(tenant, () => repo().insert(tenant, made));
    expect(out.customer_code).toBe(made.customer_code);
    const sent = world.seen.find((s) => s.sql.startsWith('insert into customer'))!;
    expect(sent.sql).toContain('returning');
    expect(sent.bindings).toHaveLength(9);
    await expect(world.as(tenant, () => repo().insert(id(), made))).rejects.toThrow(/another tenant/);
    expect(await world.read(tenant, 'select count(*)::int as n from customer')).toEqual([{ n: 1 }]);
  });

  it('setLanguage is one conditional update that holds the expected language', async () => {
    const { tenant, made } = await given();
    expect(await world.as(tenant, () => repo().setLanguage(tenant, made.id, 'en', 'hi'))).toBe(1);
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toMatch(/^update customer set language = \? where/);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining(['hi', tenant, made.id, 'en']));
    expect(await world.as(tenant, () => repo().setLanguage(tenant, made.id, 'en', 'hi'))).toBe(0);
    expect(await world.as(id(), () => repo().setLanguage(tenant, made.id, 'hi', 'en'))).toBe(0);
    expect((await world.read(tenant, 'select language from customer'))[0]!.language).toBe('hi');
  });
});
