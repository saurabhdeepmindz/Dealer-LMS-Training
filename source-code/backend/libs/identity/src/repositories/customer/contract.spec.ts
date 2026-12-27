/**
 * @file    contract.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the customer repository stores one customer per tenant and number, finds by hash and by id, never shows the rows of another tenant and changes the language once.
 */
import { describe, expect, it } from 'vitest';
import { CustomerRepository } from './contract.js';
import { InMemoryCustomerRepository } from './in-memory.fakes.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'cu1', tenant_id: 't1', customer_code: 'CUS-000001', dealer_id: 'd1', name_encrypted: 'v1:abc', mobile_encrypted: 'v1:def', mobile_hash: 'hash-1', language: 'en', created_at: '2026-12-27T10:00:00.000Z', ...over }) as never;

describe('CustomerRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryCustomerRepository()).toBeInstanceOf(CustomerRepository);
  });

  it('stores a customer and finds it by hash and by id', async () => {
    const repo = new InMemoryCustomerRepository();
    const stored = await repo.insert('t1', row());
    expect(stored.customer_code).toBe('CUS-000001');
    expect((await repo.findByMobileHash('t1', 'hash-1'))?.id).toBe('cu1');
    expect((await repo.findById('t1', 'cu1'))?.id).toBe('cu1');
    expect(await repo.findByMobileHash('t1', 'other')).toBeUndefined();
    expect(await repo.findById('t1', 'nope')).toBeUndefined();
  });

  it('never shows or takes a row of another tenant: the same number in two tenants is two customers', async () => {
    const repo = new InMemoryCustomerRepository();
    await repo.insert('t1', row());
    expect(await repo.findByMobileHash('t2', 'hash-1')).toBeUndefined();
    expect(await repo.findById('t2', 'cu1')).toBeUndefined();
    await expect(repo.insert('t2', row())).rejects.toThrow(/another tenant/);
    await repo.insert('t2', row({ id: 'cu9', tenant_id: 't2' }));
    expect((await repo.findByMobileHash('t2', 'hash-1'))?.id).toBe('cu9');
    expect(await repo.setLanguage('t2', 'cu1', 'en', 'hi')).toBe(0);
  });

  it('refuses a second customer with the same number or the same Customer ID in one tenant', async () => {
    const repo = new InMemoryCustomerRepository();
    await repo.insert('t1', row());
    await expect(repo.insert('t1', row({ id: 'cu2', customer_code: 'CUS-000002' }))).rejects.toThrow(/already exists/);
    await expect(repo.insert('t1', row({ id: 'cu3', mobile_hash: 'hash-3' }))).rejects.toThrow(/already exists/);
  });

  it('changes the language once: the first caller wins, the second changes nothing', async () => {
    const repo = new InMemoryCustomerRepository();
    await repo.insert('t1', row());
    expect(await repo.setLanguage('t1', 'cu1', 'en', 'hi')).toBe(1);
    expect(await repo.setLanguage('t1', 'cu1', 'en', 'hi')).toBe(0);
    expect((await repo.findById('t1', 'cu1'))?.language).toBe('hi');
  });
});
