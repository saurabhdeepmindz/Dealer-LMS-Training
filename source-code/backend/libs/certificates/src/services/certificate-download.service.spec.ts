/**
 * @file    certificate-download.service.spec.ts
 * @module  Certificates
 * @story   US-CUS07-003
 * @subtask ST-CUS07-003-BE-04
 * @tc      TC-CUS07-003-J01 to J03, P01 to P03, S01 to S08
 * @ac      AC-US-CUS07-003-01 to 11
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a customer asks for the PDF address of own certificate and gets a signed address valid 5 minutes for them only when the file is ready, or the preparing state
 * when it is not; another customer's, another tenant's or a made-up id gives the standard not-found error and no address; a changed file or a failed file gives the named file
 * error; a second tap makes nothing new; a download writes an audit entry without a mobile number.
 */
import { describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { CertificateDownloadService } from './certificate-download.service.js';
import { CertificateNotFoundException } from '../errors/certificate-not-found.exception.js';
import { CertificateFileException } from '../errors/certificate-file.exception.js';
import { InMemoryCertificateRepository } from '../repositories/certificate/in-memory.fakes.js';
import { InMemoryCertificateFileRepository } from '../repositories/certificate-file/in-memory.fakes.js';
import { InMemoryFileAddress, InMemoryFileBytes } from '../ports/file-address.fakes.js';

const NOW = new Date('2027-03-01T10:00:00.000Z');
const BYTES = Buffer.from('%PDF-1.4 certificate');
const SUM = createHash('sha256').update(BYTES).digest('hex');
const cert = (o: Record<string, unknown> = {}) => ({
  id: 'cert-1', tenant_id: 't1', customer_id: 'c1', attempt_id: 'a1', serial: 'SR-2027-000001', signed_code: '1.' + 'a'.repeat(64), status: 'issued' as const,
  issued_on: '2027-03-01', holder_name: 'Asha Rao', dealer_name: null, certificate_name: 'Safety Ready certificate', issuer: 'Hero', design_ref: 'default', language: 'en', ...o,
});

const make = async (opts: { ready?: boolean; tenant?: string } = {}) => {
  const certificates = new InMemoryCertificateRepository();
  const files = new InMemoryCertificateFileRepository();
  const addresses = new InMemoryFileAddress();
  const bytes = new InMemoryFileBytes();
  const audit: Record<string, unknown>[] = [];
  await certificates.insert('t1', cert());
  await files.insertPending('t1', { id: 'f1', certificate_id: 'cert-1', kind: 'pdf' });
  if (opts.ready !== false) { await files.markReady('t1', 'cert-1', 'pdf', { fileRef: 'ref-1', checksum: SUM }); bytes.put('ref-1', BYTES); }
  const checksum = { verify(b: Uint8Array, stored: string) { if (createHash('sha256').update(b).digest('hex') !== stored) throw new Error('checksum'); } };
  const svc = new CertificateDownloadService({
    tenant: { requireTenant: () => opts.tenant ?? 't1' }, certificates, files, addresses, bytes, checksum,
    audit: { async record(e: Record<string, unknown>) { audit.push(e); } }, settings: { addressSeconds: 300 }, now: () => NOW,
  });
  return { svc, files, addresses, bytes, audit, certificates };
};

describe('CertificateDownloadService.addressFor', () => {
  it('gives a signed address valid 5 minutes for this customer when the file is ready (TC-CUS07-003-J01, S03)', async () => {
    const { svc, addresses } = await make();
    const out = await svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' });
    expect(out).toEqual({ state: 'ready', address: 'https://files.example.com/ref-1?for=c1&seconds=300', expiresAt: '2027-03-01T10:05:00.000Z', expiresInSeconds: 300 });
    expect(addresses.calls).toEqual([{ fileRef: 'ref-1', customerId: 'c1', seconds: 300 }]);
  });

  it('says preparing while the file is pending and makes nothing new, even on a second tap (TC-CUS07-003-J02, S05)', async () => {
    const { svc, files, addresses } = await make({ ready: false });
    expect(await svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' })).toEqual({ state: 'preparing' });
    expect(await svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' })).toEqual({ state: 'preparing' });
    expect(addresses.calls).toHaveLength(0);
    expect((await files.find('t1', 'cert-1', 'pdf'))?.state).toBe('pending');
  });

  it('gives the named file error when the file failed or cannot be read, and the certificate stays (TC-CUS07-003-J03, P03)', async () => {
    const a = await make({ ready: false });
    await a.files.markFailed('t1', 'cert-1', 'pdf', 3);
    await expect(a.svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' })).rejects.toBeInstanceOf(CertificateFileException);
    const b = await make();
    (b.bytes as unknown as { read: () => Promise<never> }).read = async () => { throw new Error('gone'); };
    await expect(b.svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' })).rejects.toBeInstanceOf(CertificateFileException);
    expect(await b.certificates.findCurrent('t1', 'c1')).toBeDefined();
  });

  it('gives the standard not-found error for another customer, another tenant or a made-up id (TC-CUS07-003-S01, S02, S08)', async () => {
    const { svc, addresses } = await make();
    for (const input of [{ customerId: 'c2', certificateId: 'cert-1' }, { customerId: 'c1', certificateId: 'made-up' }]) {
      await expect(svc.addressFor(input)).rejects.toBeInstanceOf(CertificateNotFoundException);
    }
    const other = await make({ tenant: 't2' });
    await expect(other.svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' })).rejects.toBeInstanceOf(CertificateNotFoundException);
    expect(addresses.calls).toHaveLength(0);
  });

  it('refuses a changed file by its checksum and gives no address (TC-CUS07-003-S04, TC-CUS07-011-S01)', async () => {
    const { svc, bytes, addresses } = await make();
    bytes.put('ref-1', Buffer.from('%PDF-1.4 tampered'));
    await expect(svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' })).rejects.toBeInstanceOf(CertificateFileException);
    expect(addresses.calls).toHaveLength(0);
  });

  it('writes an audit entry with who, what and result and no mobile number on success only (TC-CUS07-003-S06, S07)', async () => {
    const { svc, audit } = await make();
    await svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' });
    expect(audit).toHaveLength(1);
    expect(audit[0]).toMatchObject({ kind: 'action', what: 'certificate.download', result: 'applied', actorId: 'c1', tenantId: 't1' });
    expect(JSON.stringify(audit[0])).not.toMatch(/mobile|phone/i);
    const none = await make({ ready: false });
    await none.svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' });
    expect(none.audit).toHaveLength(0);
  });

  it('gives the same shape every time and refuses a call with a missing customer or id (TC-CUS07-003-P01, P02)', async () => {
    const { svc } = await make();
    await expect(svc.addressFor({ customerId: '', certificateId: 'cert-1' })).rejects.toThrow();
    await expect(svc.addressFor({ customerId: 'c1', certificateId: '' })).rejects.toThrow();
    const a = await svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' });
    const b = await svc.addressFor({ customerId: 'c1', certificateId: 'cert-1' });
    expect(Object.keys(a)).toEqual(Object.keys(b));
  });
});
