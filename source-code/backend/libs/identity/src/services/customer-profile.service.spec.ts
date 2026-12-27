/**
 * @file    customer-profile.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-006
 * @subtask ST-CUS01-006-BE-04
 * @tc      TC-CUS01-006-J01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a signed-in customer changes the language of the profile to English or Hindi; the customer is the one of the token in the tenant of
 * the platform context, a missing profile is a standard 404, a repeat of the same value changes nothing, another language than the two is refused,
 * and the next sign-in reads the saved value.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ProfileNotFoundException } from '../errors/profile-not-found.exception.js';
import { InMemoryCustomerRepository } from '../repositories/customer/in-memory.fakes.js';
import { CustomerProfileService } from './customer-profile.service.js';

const rowOf = (over: Record<string, string> = {}) => ({
  id: 'cu1', tenant_id: 't1', customer_code: 'C-0001', dealer_id: 'd1', name_encrypted: 'k1.iv.name', mobile_encrypted: 'k1.iv.mobile', mobile_hash: 'hash-1',
  language: 'en', created_at: '2026-12-27T10:00:00.000Z', ...over,
});
const setup = async (tenant: string | null = 't1') => {
  const customers = new InMemoryCustomerRepository();
  await customers.insert('t1', rowOf());
  await customers.insert('t2', rowOf({ id: 'cu1', tenant_id: 't2', customer_code: 'C-9001', mobile_hash: 'hash-9', language: 'en' }));
  const calls: string[] = [];
  const real = customers.setLanguage.bind(customers);
  customers.setLanguage = async (...a) => { calls.push(a.join('|')); return real(...a); };
  const tenantCtx = { requireTenant: (): string => { if (!tenant) throw new Error('no tenant'); return tenant; } };
  return { customers, calls, service: new CustomerProfileService({ customers, tenant: tenantCtx }) };
};

describe('CustomerProfileService.saveLanguage (TC-CUS01-006-J01)', () => {
  it('J01 saves Hindi on the profile of the caller and returns it; the next sign-in reads it from the customer', async () => {
    const { service, customers } = await setup();
    expect(await service.saveLanguage({ callerId: 'cu1', language: 'hi' })).toEqual({ language: 'hi' });
    expect((await customers.findById('t1', 'cu1'))?.language).toBe('hi');
  });

  it('J01 changes it back to English', async () => {
    const { service, customers } = await setup();
    await service.saveLanguage({ callerId: 'cu1', language: 'hi' });
    expect(await service.saveLanguage({ callerId: 'cu1', language: 'en' })).toEqual({ language: 'en' });
    expect((await customers.findById('t1', 'cu1'))?.language).toBe('en');
  });

  it('a repeat of the same value has no second effect: no update is made', async () => {
    const { service, calls } = await setup();
    await service.saveLanguage({ callerId: 'cu1', language: 'hi' });
    expect(calls).toHaveLength(1);
    expect(await service.saveLanguage({ callerId: 'cu1', language: 'hi' })).toEqual({ language: 'hi' });
    expect(calls).toHaveLength(1);
  });

  it('works only in the tenant of the platform context: the customer of another tenant is not touched', async () => {
    const { service, customers } = await setup('t1');
    await service.saveLanguage({ callerId: 'cu1', language: 'hi' });
    expect((await customers.findById('t2', 'cu1'))?.language).toBe('en');
  });

  it('a caller without a profile gives ProfileNotFoundException and nothing is written', async () => {
    const { service, calls } = await setup();
    await expect(service.saveLanguage({ callerId: 'nobody', language: 'hi' })).rejects.toBeInstanceOf(ProfileNotFoundException);
    await expect(service.saveLanguage({ callerId: '', language: 'hi' })).rejects.toBeInstanceOf(ProfileNotFoundException);
    expect(calls).toHaveLength(0);
  });

  it('refuses a language other than en or hi with the standard 422 naming the field, and writes nothing', async () => {
    const { service, calls } = await setup();
    for (const bad of ['fr', 'EN', '', 'en ', undefined as unknown as string]) {
      const err = await service.saveLanguage({ callerId: 'cu1', language: bad }).catch((e: unknown) => e);
      expect(err).toBeInstanceOf(BaseException);
      expect((err as BaseException).status).toBe(422);
      expect((err as BaseException).fields.map((f) => f.field)).toEqual(['language']);
    }
    expect(calls).toHaveLength(0);
  });

  it('two changes at the same moment: the second finds the value already set by the first and still answers it', async () => {
    const { service, customers } = await setup();
    const [a, b] = await Promise.all([service.saveLanguage({ callerId: 'cu1', language: 'hi' }), service.saveLanguage({ callerId: 'cu1', language: 'hi' })]);
    expect([a.language, b.language]).toEqual(['hi', 'hi']);
    expect((await customers.findById('t1', 'cu1'))?.language).toBe('hi');
  });

  it('a profile that changes language between the read and the update is read again once and the wanted value is saved', async () => {
    const { service, customers } = await setup();
    const real = customers.setLanguage.bind(customers);
    let first = true;
    customers.setLanguage = async (t, id, from, to) => { if (first) { first = false; await real(t, id, 'en', 'hi'); } return real(t, id, from, to); };
    expect(await service.saveLanguage({ callerId: 'cu1', language: 'en' })).toEqual({ language: 'en' });
    expect((await customers.findById('t1', 'cu1'))?.language).toBe('en');
  });

  it('never puts a name, number or code in an error message', async () => {
    const { service } = await setup();
    const err = (await service.saveLanguage({ callerId: 'nobody', language: 'hi' }).catch((e: unknown) => e)) as Error;
    expect(err.message).not.toMatch(/nobody|C-0001|hash-1/);
  });
});
