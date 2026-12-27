/**
 * @file    contract.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-06
 * @tc      TC-CUS07-001-S01
 * @ac      AC-US-CUS07-001-08
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the certificate repository contract, run against the in-memory stand-in with two tenants and two customers: one certificate for each customer and one serial
 * for each tenant, reads by owner, by serial and for render, a listing for the tenant a page at a time, a revoke that works once, and the rows of another tenant or customer
 * never shown or changed.
 */
import { describe, expect, it } from 'vitest';
import { CertificateRepository, DuplicateCertificateError } from './contract.js';
import { InMemoryCertificateRepository } from './in-memory.fakes.js';

const row = (over: Record<string, unknown> = {}) =>
  ({ id: 'c1', tenant_id: 't1', customer_id: 'u1', attempt_id: 'a1', serial: 'SR-2027-000001', signed_code: 'sig.1', status: 'issued', issued_on: '2027-01-05T10:00:00.000Z', holder_name: 'Asha K', dealer_name: null, certificate_name: 'Safety Ready certificate', issuer: 'Issuer', design_ref: 'default', language: 'en', ...over }) as never;

describe('CertificateRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryCertificateRepository()).toBeInstanceOf(CertificateRepository);
  });

  it('insert keeps a row and gives it back; findCurrent, findOwned, findBySerial and findForRender read it', async () => {
    const repo = new InMemoryCertificateRepository();
    const made = await repo.insert('t1', row());
    expect(made.id).toBe('c1');
    expect((await repo.findCurrent('t1', 'u1'))?.serial).toBe('SR-2027-000001');
    expect((await repo.findOwned('t1', 'u1', 'c1'))?.id).toBe('c1');
    expect((await repo.findBySerial('t1', 'SR-2027-000001'))?.id).toBe('c1');
    expect((await repo.findForRender('t1', 'c1'))?.id).toBe('c1');
  });

  it('TC-CUS07-001-S01 allows one certificate for each customer: a second insert for the same customer is refused as a duplicate and the first stays', async () => {
    const repo = new InMemoryCertificateRepository();
    await repo.insert('t1', row());
    await expect(repo.insert('t1', row({ id: 'c2', serial: 'SR-2027-000002' }))).rejects.toBeInstanceOf(DuplicateCertificateError);
    expect((await repo.findCurrent('t1', 'u1'))?.id).toBe('c1');
  });

  it('allows one serial number for each tenant (the same serial in another tenant is allowed)', async () => {
    const repo = new InMemoryCertificateRepository();
    await repo.insert('t1', row());
    await expect(repo.insert('t1', row({ id: 'c2', customer_id: 'u2' }))).rejects.toBeInstanceOf(DuplicateCertificateError);
    await expect(repo.insert('t2', row({ id: 'c3', tenant_id: 't2' }))).resolves.toBeTruthy();
  });

  it('findOwned gives nothing for another customer, another tenant or a made-up id', async () => {
    const repo = new InMemoryCertificateRepository();
    await repo.insert('t1', row());
    expect(await repo.findOwned('t1', 'u2', 'c1')).toBeUndefined();
    expect(await repo.findOwned('t2', 'u1', 'c1')).toBeUndefined();
    expect(await repo.findOwned('t1', 'u1', 'nope')).toBeUndefined();
    expect(await repo.findCurrent('t1', 'u2')).toBeUndefined();
    expect(await repo.findBySerial('t2', 'SR-2027-000001')).toBeUndefined();
    expect(await repo.findForRender('t2', 'c1')).toBeUndefined();
  });

  it('refuses a row for another tenant than the one given', async () => {
    const repo = new InMemoryCertificateRepository();
    await expect(repo.insert('t2', row())).rejects.toThrow(/another tenant/);
  });

  it('gives copies: changing what was read does not change the stored row', async () => {
    const repo = new InMemoryCertificateRepository();
    await repo.insert('t1', row());
    const a = await repo.findCurrent('t1', 'u1');
    (a as { holder_name: string }).holder_name = 'Changed';
    expect((await repo.findCurrent('t1', 'u1'))?.holder_name).toBe('Asha K');
  });

  it('lockForCustomer answers and takes the same arguments as the database repository', async () => {
    await expect(new InMemoryCertificateRepository().lockForCustomer('t1', 'u1')).resolves.toBeUndefined();
    await expect(new InMemoryCertificateRepository().lockForCustomer('', 'u1')).rejects.toThrow(/tenant/);
  });

  it('listForTenant gives one tenant newest first, a page at a time, and can filter by status', async () => {
    const repo = new InMemoryCertificateRepository();
    for (let i = 1; i <= 5; i++) await repo.insert('t1', row({ id: `c${i}`, customer_id: `u${i}`, serial: `SR-2027-00000${i}`, issued_on: `2027-01-0${i}T10:00:00.000Z` }));
    await repo.insert('t2', row({ id: 'x1', tenant_id: 't2', customer_id: 'u9', serial: 'SR-2027-000009' }));
    await repo.markRevoked('t1', 'c2');
    expect((await repo.listForTenant('t1', { limit: 2, offset: 0 })).map((c) => c.id)).toEqual(['c5', 'c4']);
    expect((await repo.listForTenant('t1', { limit: 2, offset: 4 })).map((c) => c.id)).toEqual(['c1']);
    expect((await repo.listForTenant('t1', { limit: 10, offset: 0, status: 'revoked' })).map((c) => c.id)).toEqual(['c2']);
    expect((await repo.listForTenant('t2', { limit: 10, offset: 0 })).map((c) => c.id)).toEqual(['x1']);
    await expect(repo.listForTenant('t1', { limit: 0, offset: 0 })).rejects.toThrow(/limit/);
    await expect(repo.listForTenant('t1', { limit: 500, offset: 0 })).rejects.toThrow(/limit/);
    await expect(repo.listForTenant('t1', { limit: 5, offset: -1 })).rejects.toThrow(/offset/);
  });

  it('countByStatus counts the issued and the revoked ones of one tenant', async () => {
    const repo = new InMemoryCertificateRepository();
    await repo.insert('t1', row());
    await repo.insert('t1', row({ id: 'c2', customer_id: 'u2', serial: 'SR-2027-000002' }));
    await repo.insert('t2', row({ id: 'x1', tenant_id: 't2' }));
    await repo.markRevoked('t1', 'c2');
    expect(await repo.countByStatus('t1')).toEqual({ issued: 1, revoked: 1 });
    expect(await repo.countByStatus('t3')).toEqual({ issued: 0, revoked: 0 });
  });

  it('markRevoked changes an issued certificate once and says how many rows changed; never another tenant; never the serial or the signed code', async () => {
    const repo = new InMemoryCertificateRepository();
    await repo.insert('t1', row());
    expect(await repo.markRevoked('t2', 'c1')).toBe(0);
    expect(await repo.markRevoked('t1', 'c1')).toBe(1);
    expect(await repo.markRevoked('t1', 'c1')).toBe(0);
    const c = await repo.findCurrent('t1', 'u1');
    expect([c?.status, c?.serial, c?.signed_code]).toEqual(['revoked', 'SR-2027-000001', 'sig.1']);
  });
});
