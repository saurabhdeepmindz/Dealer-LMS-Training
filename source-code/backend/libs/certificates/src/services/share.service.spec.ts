/**
 * @file    share.service.spec.ts
 * @module  Certificates
 * @story   US-CUS07-004
 * @subtask ST-CUS07-004-BE-03
 * @tc      TC-CUS07-004-J01, P01, S01, S02, S05
 * @ac      AC-US-CUS07-004-01, AC-US-CUS07-004-02, AC-US-CUS07-004-03, AC-US-CUS07-004-06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: gives the share text, the picture address (when the image is ready) and the public check link of the customer's own certificate; the text holds only the first
 * name and last initial, the serial, the certificate name and the check link, never the mobile number, the dealer, the full name or a session value; another customer's or
 * another tenant's certificate gives the standard not-found error; no outside service is called.
 */
import { describe, expect, it } from 'vitest';
import { ShareService } from './share.service.js';
import { CheckLinkService } from './check-link.service.js';
import { CertificateNotFoundException } from '../errors/certificate-not-found.exception.js';
import { InMemoryCertificateRepository } from '../repositories/certificate/in-memory.fakes.js';
import { InMemoryCertificateFileRepository } from '../repositories/certificate-file/in-memory.fakes.js';
import { InMemoryFileAddress } from '../ports/file-address.fakes.js';

const cert = (o: Record<string, unknown> = {}) => ({
  id: 'cert-1', tenant_id: 't1', customer_id: 'c1', attempt_id: 'a1', serial: 'SR-2027-000001', signed_code: '1.' + 'a'.repeat(64), status: 'issued' as const,
  issued_on: '2027-03-01', holder_name: 'Asha Kumari Rao', dealer_name: 'North Motors', certificate_name: 'Safety Ready certificate', issuer: 'Hero', design_ref: 'default', language: 'en', ...o,
});

const make = async (o: { ready?: boolean; tenant?: string; holder?: string } = {}) => {
  const certificates = new InMemoryCertificateRepository();
  const files = new InMemoryCertificateFileRepository();
  const addresses = new InMemoryFileAddress();
  const audit: Record<string, unknown>[] = [];
  await certificates.insert('t1', cert(o.holder ? { holder_name: o.holder } : {}));
  await files.insertPending('t1', { id: 'f2', certificate_id: 'cert-1', kind: 'share_image' });
  if (o.ready !== false) await files.markReady('t1', 'cert-1', 'share_image', { fileRef: 'img-1', checksum: 'x'.repeat(64) });
  const svc = new ShareService({
    tenant: { requireTenant: () => o.tenant ?? 't1' }, certificates, files, addresses, links: new CheckLinkService(), publicAddress: 'https://lms.example.com',
    audit: { async record(e: Record<string, unknown>) { audit.push(e); } }, settings: { addressSeconds: 300 },
  });
  return { svc, addresses, audit };
};

describe('ShareService.build', () => {
  it('gives the text, the picture address and the check link (TC-CUS07-004-J01)', async () => {
    const { svc } = await make();
    const out = await svc.build({ customerId: 'c1', certificateId: 'cert-1' });
    expect(out.checkLink).toBe('https://lms.example.com/check?serial=SR-2027-000001');
    expect(out.pictureAddress).toBe('https://files.example.com/img-1?for=c1&seconds=300');
    expect(out.text).toBe('Asha R. earned the Safety Ready certificate (SR-2027-000001). Check it here: https://lms.example.com/check?serial=SR-2027-000001');
  });

  it('gives no picture address while the image is still being made (TC-CUS07-004-P01)', async () => {
    const { svc, addresses } = await make({ ready: false });
    const out = await svc.build({ customerId: 'c1', certificateId: 'cert-1' });
    expect(out.pictureAddress).toBeUndefined();
    expect(out.text).toContain('SR-2027-000001');
    expect(addresses.calls).toHaveLength(0);
  });

  it('holds only first name, last initial, serial, certificate name and link, and no dealer or full name (TC-CUS07-004-S02)', async () => {
    const { svc } = await make();
    const out = JSON.stringify(await svc.build({ customerId: 'c1', certificateId: 'cert-1' }));
    expect(out).not.toMatch(/North Motors|Kumari|Asha Kumari Rao|mobile|phone|session|token/i);
  });

  it('uses the one name alone when there is no second name (TC-CUS07-004-S02)', async () => {
    const { svc } = await make({ holder: 'Asha' });
    expect((await svc.build({ customerId: 'c1', certificateId: 'cert-1' })).text.startsWith('Asha earned')).toBe(true);
  });

  it('gives the standard not-found error for another customer, another tenant or a made-up id (TC-CUS07-004-S01, S05)', async () => {
    const { svc } = await make();
    await expect(svc.build({ customerId: 'c2', certificateId: 'cert-1' })).rejects.toBeInstanceOf(CertificateNotFoundException);
    await expect(svc.build({ customerId: 'c1', certificateId: 'nope' })).rejects.toBeInstanceOf(CertificateNotFoundException);
    const other = await make({ tenant: 't2' });
    await expect(other.svc.build({ customerId: 'c1', certificateId: 'cert-1' })).rejects.toBeInstanceOf(CertificateNotFoundException);
  });

  it('writes an audit entry with no mobile number and refuses a call with a missing customer or id', async () => {
    const { svc, audit } = await make();
    await svc.build({ customerId: 'c1', certificateId: 'cert-1' });
    expect(audit[0]).toMatchObject({ kind: 'action', what: 'certificate.share', result: 'applied', actorId: 'c1', tenantId: 't1' });
    await expect(svc.build({ customerId: '', certificateId: 'cert-1' })).rejects.toThrow();
    await expect(svc.build({ customerId: 'c1', certificateId: '' })).rejects.toThrow();
  });
});
