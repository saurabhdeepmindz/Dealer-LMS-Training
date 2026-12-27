/**
 * @file    contract.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the registration repository stores a registration, finds it by handle hash and by number, never shows the rows of another tenant, allows one open registration per number and closes a registration once.
 */
import { describe, expect, it } from 'vitest';
import { RegistrationRepository } from './contract.js';
import { InMemoryRegistrationRepository } from './in-memory.fakes.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'r1', tenant_id: 't1', handle_hash: 'hh1', dealer_id: 'd1', device_kind: 'phone', language: 'en', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', mobile_hash: 'mh1', customer_id: null, status: 'new', created_at: '2026-12-27T10:00:00.000Z', ...over }) as never;

describe('RegistrationRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryRegistrationRepository()).toBeInstanceOf(RegistrationRepository);
  });

  it('stores a registration and finds it by handle hash and by open number', async () => {
    const repo = new InMemoryRegistrationRepository();
    expect((await repo.insert('t1', row())).status).toBe('new');
    expect((await repo.findByHandleHash('t1', 'hh1'))?.id).toBe('r1');
    expect((await repo.findOpenByMobileHash('t1', 'mh1'))?.id).toBe('r1');
    expect(await repo.findByHandleHash('t1', 'nope')).toBeUndefined();
    expect(await repo.findOpenByMobileHash('t1', 'nope')).toBeUndefined();
  });

  it('never shows or takes a row of another tenant', async () => {
    const repo = new InMemoryRegistrationRepository();
    await repo.insert('t1', row());
    expect(await repo.findByHandleHash('t2', 'hh1')).toBeUndefined();
    expect(await repo.findOpenByMobileHash('t2', 'mh1')).toBeUndefined();
    await expect(repo.insert('t2', row())).rejects.toThrow(/another tenant/);
    expect(await repo.markUsed('t2', 'r1', null)).toBe(0);
    await repo.insert('t2', row({ id: 'r9', tenant_id: 't2' }));
    expect((await repo.findByHandleHash('t2', 'hh1'))?.id).toBe('r9');
  });

  it('allows one open registration per number, and a new one once the old is used', async () => {
    const repo = new InMemoryRegistrationRepository();
    await repo.insert('t1', row());
    await expect(repo.insert('t1', row({ id: 'r2', handle_hash: 'hh2' }))).rejects.toThrow(/open registration/);
    expect(await repo.markUsed('t1', 'r1', null)).toBe(1);
    await repo.insert('t1', row({ id: 'r2', handle_hash: 'hh2' }));
    expect((await repo.findOpenByMobileHash('t1', 'mh1'))?.id).toBe('r2');
  });

  it('refuses a repeated id or handle', async () => {
    const repo = new InMemoryRegistrationRepository();
    await repo.insert('t1', row({ status: 'used' }));
    await expect(repo.insert('t1', row({ mobile_hash: 'other' }))).rejects.toThrow(/already exists/);
    await expect(repo.insert('t1', row({ id: 'r3', mobile_hash: 'other' }))).rejects.toThrow(/already exists/);
  });

  it('closes a registration once: the first caller wins and sets the customer, the second changes nothing', async () => {
    const repo = new InMemoryRegistrationRepository();
    await repo.insert('t1', row());
    expect(await repo.markUsed('t1', 'r1', 'cu1')).toBe(1);
    expect(await repo.markUsed('t1', 'r1', 'cu2')).toBe(0);
    const closed = await repo.findByHandleHash('t1', 'hh1');
    expect([closed?.status, closed?.customer_id]).toEqual(['used', 'cu1']);
    expect(await repo.findOpenByMobileHash('t1', 'mh1')).toBeUndefined();
  });
});
