/**
 * @file    database.int.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, filters by tenant, switches a choice off with one conditional update and never touches the learning record.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */

import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { withParents } from '../../../../../tests/integration/parents.world.js';
import { ConsentRecordRepository } from './contract.js';
import { DatabaseConsentRecordRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseConsentRecordRepository(world.tenants));
const rec = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, customer_id: id(), registration_id: null, choice: 'messages', given: true, notice_version: 'v1', language_shown: 'en', changed_at: '2026-12-27T10:00:00.000Z', ...over }) as never as any;
const given = async (...overs: Record<string, unknown>[]) => {
  const tenant = id();
  const rows = overs.map((o) => rec(tenant, o));
  await world.as(tenant, () => repo().insertChoices(tenant, rows));
  world.seen.length = 0;
  return { tenant, rows };
};
const all = (tenant: string) => world.read(tenant, 'select * from consent_record');

describe('DatabaseConsentRecordRepository', () => {
  it('is a ConsentRecordRepository', () => {
    expect(repo()).toBeInstanceOf(ConsentRecordRepository);
  });

  it('insertChoices inserts each row with bindings and gives the stored row; a row for another tenant is refused', async () => {
    const tenant = id();
    const one = rec(tenant);
    const two = rec(tenant, { choice: 'improve-lessons' });
    const out = await world.as(tenant, () => repo().insertChoices(tenant, [one, two]));
    expect(out[0]).toMatchObject({ id: one.id, choice: 'messages', changed_at: '2026-12-27T10:00:00.000Z' });
    const inserts = world.seen.filter((s) => s.sql.startsWith('insert into consent_record'));
    expect(inserts).toHaveLength(2);
    expect(inserts[0]!.bindings).toHaveLength(9);
    expect(inserts[0]!.bindings).toEqual(expect.arrayContaining([one.id, tenant]));
    await expect(world.as(tenant, () => repo().insertChoices(id(), [one]))).rejects.toThrow(/another tenant/);
    expect(await all(tenant)).toHaveLength(2);
  });

  it('findByOwner filters by tenant and owner with bindings, for a customer and for a registration', async () => {
    const customer = id();
    const registration = id();
    const { tenant } = await given({ customer_id: customer, choice: 'improve-lessons' }, { customer_id: customer, choice: 'learning-record' }, { customer_id: null, registration_id: registration });
    const found = await world.as(tenant, () => repo().findByOwner(tenant, { customerId: customer }));
    expect(found.map((r) => r.choice)).toEqual(['learning-record', 'improve-lessons']);
    expect(world.seen[0]!.sql).toMatch(/tenant_id = \? and customer_id = \? order by/);
    expect(await world.as(tenant, () => repo().findByOwner(tenant, { registrationId: registration }))).toHaveLength(1);
    expect(world.seen[1]!.sql).toMatch(/tenant_id = \? and registration_id = \? order by/);
    await expect(world.as(tenant, () => repo().findByOwner(tenant, { customerId: "x'; drop table consent_record;--" }))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[2]!.sql).not.toContain('drop table');
    expect(await all(tenant)).toHaveLength(3);
  });

  it('switchOff is one conditional update that holds the expected state and never touches the learning record', async () => {
    const customer = id();
    const { tenant } = await given({ customer_id: customer }, { customer_id: customer, choice: 'learning-record' });
    const at = '2026-12-28T10:00:00.000Z';
    expect(await world.as(tenant, () => repo().switchOff(tenant, customer, 'messages', at))).toBe(1);
    expect(world.seen).toHaveLength(2); // the change, then its history row (DEF-PLT-013)
    expect(world.seen[1]!.sql).toMatch(/^insert into consent_event /);
    expect(world.seen[0]!.sql).toMatch(/^update consent_record set/);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([false, at, tenant, customer, 'messages', true, 'learning-record']));
    expect(await world.as(tenant, () => repo().switchOff(tenant, customer, 'messages', at))).toBe(0);
    expect(await world.as(tenant, () => repo().switchOff(tenant, customer, 'learning-record' as never, at))).toBe(0);
    const after = await all(tenant);
    expect(after.find((r) => r.choice === 'learning-record')!.given).toBe(true);
    expect(after.find((r) => r.choice === 'messages')!.given).toBe(false);
  });

  it('attachToCustomer moves the rows of one registration in one tenant', async () => {
    const registration = id();
    const own = { customer_id: null, registration_id: registration };
    const { tenant } = await given(own, { ...own, choice: 'improve-lessons' }, { ...own, choice: 'learning-record' }, { customer_id: null, registration_id: id() });
    const customer = id();
    expect(await world.as(tenant, () => repo().attachToCustomer(tenant, registration, customer))).toBe(3);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining([tenant, registration, customer]));
    const after = await all(tenant);
    expect(after.filter((r) => r.customer_id === customer && r.registration_id === null)).toHaveLength(3);
    expect(after.filter((r) => r.registration_id !== null)).toHaveLength(1);
  });
});
