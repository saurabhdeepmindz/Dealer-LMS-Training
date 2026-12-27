/**
 * @file    certificate-store.adapter.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-07
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the store adapter gives the tenant administrator's register what it needs over the certificate repository: a page of rows without the mobile number or the
 * signed code, one row, the count for each status, and a revoke that follows the table of allowed steps (issued to revoked only) and never shows another tenant's row.
 */
import { describe, expect, it } from 'vitest';
import { StatusTransitionPolicy } from '@libs/core';
import { CertificateStoreAdapter } from './certificate-store.adapter.js';
import { CertificateTransitions } from '../policies/certificate-transitions.policy.js';
import { InMemoryCertificateRepository } from '../repositories/certificate/in-memory.fakes.js';

const row = (over: Record<string, unknown> = {}) =>
  ({ id: 'c1', tenant_id: 't1', customer_id: 'u1', attempt_id: 'a1', serial: 'SR-2027-000001', signed_code: 'sig.1', status: 'issued', issued_on: '2027-01-05T10:00:00.000Z', holder_name: 'Asha K', dealer_name: 'North Motors', certificate_name: 'Safety Ready certificate', issuer: 'Issuer', design_ref: 'default', language: 'en', ...over }) as never;

const setup = async () => {
  const repo = new InMemoryCertificateRepository();
  await repo.insert('t1', row());
  await repo.insert('t1', row({ id: 'c2', customer_id: 'u2', serial: 'SR-2027-000002', issued_on: '2027-01-06T10:00:00.000Z' }));
  await repo.insert('t2', row({ id: 'x1', tenant_id: 't2', customer_id: 'u9' }));
  return { repo, store: new CertificateStoreAdapter(repo, new CertificateTransitions(new StatusTransitionPolicy())) };
};

describe('CertificateStoreAdapter', () => {
  it('findPage gives the tenant rows newest first with the fields of the register only (no signed code, no attempt, no mobile number)', async () => {
    const { store } = await setup();
    const page = await store.findPage('t1', { limit: 10, offset: 0 });
    expect(page.map((r) => r.id)).toEqual(['c2', 'c1']);
    expect(Object.keys(page[0] as object).sort()).toEqual(['certificateName', 'dealerName', 'holderName', 'id', 'issuedOn', 'language', 'serial', 'status']);
    expect(JSON.stringify(page)).not.toMatch(/sig\.1|a1|mobile/);
  });

  it('findPage can filter by status and refuses a bad page', async () => {
    const { store } = await setup();
    await store.markRevoked('t1', 'c1');
    expect((await store.findPage('t1', { limit: 10, offset: 0, status: 'revoked' })).map((r) => r.id)).toEqual(['c1']);
    await expect(store.findPage('t1', { limit: 0, offset: 0 })).rejects.toThrow(/limit/);
  });

  it('findOne gives one row of the tenant; an id of another tenant or a made-up id is not found', async () => {
    const { store } = await setup();
    expect((await store.findOne('t1', 'c1'))?.serial).toBe('SR-2027-000001');
    expect(await store.findOne('t1', 'x1')).toBeUndefined();
    expect(await store.findOne('t2', 'c1')).toBeUndefined();
  });

  it('countByStatus counts the tenant only', async () => {
    const { store } = await setup();
    expect(await store.countByStatus('t1')).toEqual({ issued: 2, revoked: 0 });
    await store.markRevoked('t1', 'c2');
    expect(await store.countByStatus('t1')).toEqual({ issued: 1, revoked: 1 });
    expect(await store.countByStatus('t2')).toEqual({ issued: 1, revoked: 0 });
  });

  it('markRevoked moves issued to revoked once and gives the row; a second revoke is refused with the standard 409 error', async () => {
    const { store } = await setup();
    expect((await store.markRevoked('t1', 'c1')).status).toBe('revoked');
    await expect(store.markRevoked('t1', 'c1')).rejects.toMatchObject({ code: 'ILLEGAL_TRANSITION', status: 409 });
  });

  it('markRevoked of another tenant or a made-up id is the standard not-found error and changes nothing', async () => {
    const { store, repo } = await setup();
    await expect(store.markRevoked('t2', 'c1')).rejects.toMatchObject({ code: 'NOT_FOUND', status: 404 });
    await expect(store.markRevoked('t1', 'nope')).rejects.toMatchObject({ code: 'NOT_FOUND' });
    expect(await repo.countByStatus('t1')).toEqual({ issued: 2, revoked: 0 });
  });

  it('a revoke that lost the race (the row changed under it) is refused as an illegal step, not as a success', async () => {
    const { store, repo } = await setup();
    const real = repo.markRevoked.bind(repo);
    repo.markRevoked = async () => { await real('t1', 'c1'); return 0; };
    await expect(store.markRevoked('t1', 'c1')).rejects.toMatchObject({ code: 'ILLEGAL_TRANSITION' });
  });
});
