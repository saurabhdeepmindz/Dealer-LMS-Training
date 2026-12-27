/**
 * @file    customer-provisioner.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-06
 * @tc      supporting unit test (TC-CUS01-005-S03 helper)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a first good code makes one customer, a returning number gets the same customer, two requests at the same moment make one customer, and the consent rows move to the customer.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryConsentRecordRepository } from '../repositories/consent-record/in-memory.fakes.js';
import { InMemoryCustomerRepository } from '../repositories/customer/in-memory.fakes.js';
import { CustomerProvisioner } from './customer-provisioner.service.js';

const reg = (over: Record<string, string> = {}) => ({ id: 'rg-1', dealer_id: 'd-1', language: 'en', mobile_hash: 'mh-1', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', ...over });

function setup(codes: string[] = ['CU-AAAAAAAAAA', 'CU-BBBBBBBBBB', 'CU-CCCCCCCCCC']) {
  const customers = new InMemoryCustomerRepository();
  const consents = new InMemoryConsentRecordRepository();
  let n = 0;
  const calls: string[] = [];
  const service = new CustomerProvisioner({
    customers, consents, ids: { next: () => { const c = codes.shift() ?? `CU-ZZZZZZZZ${++n}`; calls.push(c); return c; } },
    newId: () => `cu-${++n}`, now: () => Date.parse('2027-01-10T10:00:00.000Z'),
  });
  return { customers, consents, service, calls };
}

describe('CustomerProvisioner.findOrCreate', () => {
  it('makes a customer for a new number with the stored encrypted values, dealer, language and a Customer ID', async () => {
    const { service, customers } = setup();
    const out = await service.findOrCreate({ tenantId: 't-1', registration: reg() });
    expect(out.created).toBe(true);
    expect(out.customer).toMatchObject({ tenant_id: 't-1', customer_code: 'CU-AAAAAAAAAA', dealer_id: 'd-1', language: 'en', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', mobile_hash: 'mh-1' });
    expect(customers.rows).toHaveLength(1);
  });

  it('gives the same customer and Customer ID to a returning number, with no new Customer ID drawn', async () => {
    const { service, calls, customers } = setup();
    const a = await service.findOrCreate({ tenantId: 't-1', registration: reg() });
    const b = await service.findOrCreate({ tenantId: 't-1', registration: reg({ id: 'rg-2', dealer_id: 'd-9' }) });
    expect(b.created).toBe(false);
    expect(b.customer.id).toBe(a.customer.id);
    expect(b.customer.customer_code).toBe('CU-AAAAAAAAAA');
    expect(b.customer.dealer_id).toBe('d-1');
    expect(calls).toHaveLength(1);
    expect(customers.rows).toHaveLength(1);
  });

  it('keeps the tenants apart: the same hash in another tenant is another customer', async () => {
    const { service, customers } = setup();
    const a = await service.findOrCreate({ tenantId: 't-1', registration: reg() });
    const b = await service.findOrCreate({ tenantId: 't-2', registration: reg() });
    expect(b.created).toBe(true);
    expect(b.customer.id).not.toBe(a.customer.id);
    expect(customers.rows).toHaveLength(2);
  });

  it('moves the consent rows of the registration to the customer, for a new and a returning customer', async () => {
    const { service, consents } = setup();
    const calls: unknown[][] = [];
    const real = consents.attachToCustomer.bind(consents);
    consents.attachToCustomer = async (...args) => { calls.push(args); return real(...args); };
    const a = await service.findOrCreate({ tenantId: 't-1', registration: reg() });
    await service.findOrCreate({ tenantId: 't-1', registration: reg({ id: 'rg-2' }) });
    expect(calls).toEqual([['t-1', 'rg-1', a.customer.id], ['t-1', 'rg-2', a.customer.id]]);
  });

  it('two requests at the same moment for one number make one customer and both get it', async () => {
    const { service, customers } = setup();
    const [a, b] = await Promise.all([service.findOrCreate({ tenantId: 't-1', registration: reg() }), service.findOrCreate({ tenantId: 't-1', registration: reg({ id: 'rg-2' }) })]);
    expect(customers.rows).toHaveLength(1);
    expect(a.customer.id).toBe(b.customer.id);
    expect([a.created, b.created].filter(Boolean)).toHaveLength(1);
  });

  it('draws another Customer ID when the unique key refuses the first one, and gives up after the tries', async () => {
    const { service, customers, calls } = setup(['CU-DUPLICATE0', 'CU-DUPLICATE0', 'CU-FRESHFRESH']);
    await customers.insert('t-1', { id: 'x', tenant_id: 't-1', customer_code: 'CU-DUPLICATE0', dealer_id: 'd', name_encrypted: 'n', mobile_encrypted: 'm', mobile_hash: 'other', language: 'en', created_at: '2027-01-01T00:00:00.000Z' });
    const out = await service.findOrCreate({ tenantId: 't-1', registration: reg() });
    expect(out.customer.customer_code).toBe('CU-FRESHFRESH');
    expect(calls).toHaveLength(3);
    const stuck = new CustomerProvisioner({ customers, consents: { attachToCustomer: async () => 0 }, ids: { next: () => 'CU-DUPLICATE0' }, newId: () => 'y', now: () => 0, attempts: 3 });
    await expect(stuck.findOrCreate({ tenantId: 't-1', registration: reg({ mobile_hash: 'mh-9' }) })).rejects.toThrow(/already exists/);
  });

  it('refuses a missing tenant or registration', async () => {
    const { service } = setup();
    for (const bad of [undefined, { tenantId: '', registration: reg() }, { tenantId: 't-1', registration: reg({ mobile_hash: '' }) }, { tenantId: 't-1' }]) await expect(service.findOrCreate(bad as never)).rejects.toThrow(/needed/);
  });
});
