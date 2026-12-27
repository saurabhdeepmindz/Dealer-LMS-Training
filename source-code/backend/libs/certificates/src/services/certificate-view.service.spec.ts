/**
 * @file    certificate-view.service.spec.ts
 * @module  Certificates
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-03
 * @tc      TC-CUS07-002-J01 to J09, P01 to P09, S04, S06
 * @ac      AC-US-CUS07-002-01 to 09, AC-US-CUS07-002-13, AC-US-CUS07-002-15
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: gives the signed-in customer's certificate with the tenant's name, wording, logo, the holder, dealer, date, serial and the check link, or the not-yet-earned
 * state; never another customer's or tenant's certificate; creates nothing; a changed tenant design shows at once while the serial and signed code stay as issued.
 */
import { describe, expect, it } from 'vitest';
import { CertificateViewService } from './certificate-view.service.js';
import { CertificateDesignReader } from './certificate-design-reader.service.js';
import { CheckLinkService } from './check-link.service.js';
import { NotEarnedBuilder } from './not-earned-builder.service.js';
import { InMemoryCertificateRepository } from '../repositories/certificate/in-memory.fakes.js';
import { InMemoryCertificateFileRepository } from '../repositories/certificate-file/in-memory.fakes.js';
import { InMemoryTenantDesign } from '../ports/tenant-design.fakes.js';
import { InMemoryAttemptSummary, InMemoryStageCompletionReader } from '../ports/issue-sources.fakes.js';

const row = (o: Record<string, unknown> = {}) => ({
  id: 'cert-1', tenant_id: 't1', customer_id: 'c1', attempt_id: 'a1', serial: 'SR-2027-000001', signed_code: '1700000000000.' + 'a'.repeat(64), status: 'issued' as const,
  issued_on: '2027-03-01', holder_name: 'Asha Rao', dealer_name: 'North Motors', certificate_name: 'Safety Ready certificate', issuer: 'Hero', design_ref: 'default', language: 'en', ...o,
});

const make = async (tenant = 't1') => {
  const certificates = new InMemoryCertificateRepository();
  const files = new InMemoryCertificateFileRepository();
  const designs = new InMemoryTenantDesign();
  const stages = new InMemoryStageCompletionReader();
  const summary = new InMemoryAttemptSummary();
  stages.seed('t1', 'c1', ['education']);
  const svc = new CertificateViewService({
    tenant: { requireTenant: () => tenant },
    certificates,
    files,
    design: new CertificateDesignReader(designs),
    links: new CheckLinkService(),
    notEarned: new NotEarnedBuilder(stages, summary),
    publicAddress: 'https://lms.example.com',
  });
  return { svc, certificates, designs, files };
};

describe('CertificateViewService.current', () => {
  it('gives the certificate with name, wording, logo, holder, dealer, date, serial and check link (TC-CUS07-002-J01, J02, J03, J07, P01, P02, P03, P07)', async () => {
    const { svc, certificates, designs, files } = await make();
    await certificates.insert('t1', row());
    designs.seed('t1', { wording: 'Well done', logo: 'logo-1' });
    const v = await svc.current({ customerId: 'c1' });
    expect(v.state).toBe('earned');
    if (v.state !== 'earned') return;
    expect(v.certificate).toMatchObject({ id: 'cert-1', serial: 'SR-2027-000001', holderName: 'Asha Rao', dealerName: 'North Motors', issuedOn: '2027-03-01', status: 'issued', language: 'en' });
    expect(v.certificate.checkLink).toBe('https://lms.example.com/check?serial=SR-2027-000001');
    expect(v.design).toMatchObject({ wording: 'Well done', logo: 'logo-1' });
    expect(v.certificate.pdfState).toBe('PREPARING');
    await files.insertPending('t1', { id: 'f1', certificate_id: 'cert-1', kind: 'pdf' });
    await files.markReady('t1', 'cert-1', 'pdf', { fileRef: 'r', checksum: 'x'.repeat(64) });
    const again = await svc.current({ customerId: 'c1' });
    expect(again.state === 'earned' && again.certificate.pdfState).toBe('READY');
  });

  it('gives the not-yet-earned state with the three steps when there is no certificate, and creates none (TC-CUS07-002-J04, J05, J06, S04)', async () => {
    const { svc, certificates } = await make();
    const v = await svc.current({ customerId: 'c1' });
    expect(v.state).toBe('not_earned');
    if (v.state !== 'not_earned') return;
    expect(v.steps.map((s) => s.name)).toEqual(['Awareness', 'Education', 'Assessment']);
    expect(v.missing).toContain('Education');
    expect(await certificates.findCurrent('t1', 'c1')).toBeUndefined();
  });

  it('shows a changed tenant name at once while the serial and signed code stay as issued (TC-CUS07-002-J08, P08)', async () => {
    const { svc, certificates, designs } = await make();
    const stored = await certificates.insert('t1', row());
    designs.seed('t1', { certificateName: 'Road Safety Pass' });
    const v = await svc.current({ customerId: 'c1' });
    if (v.state !== 'earned') throw new Error('expected earned');
    expect(v.certificate.certificateName).toBe('Road Safety Pass');
    expect(v.certificate.serial).toBe(stored.serial);
    expect(v.certificate.signedCode).toBe(stored.signed_code);
  });

  it('uses the name Safety Ready certificate when the tenant set none (TC-CUS07-002-J09, P09)', async () => {
    const { svc, certificates } = await make();
    await certificates.insert('t1', row());
    const v = await svc.current({ customerId: 'c1' });
    if (v.state !== 'earned') throw new Error('expected earned');
    expect(v.certificate.certificateName).toBe('Safety Ready certificate');
  });

  it('never gives another customer or another tenant certificate (TC-CUS07-002-S06)', async () => {
    const { svc, certificates } = await make('t2');
    await certificates.insert('t1', row());
    expect((await svc.current({ customerId: 'c1' })).state).toBe('not_earned');
    const same = await make('t1');
    await same.certificates.insert('t1', row());
    expect((await same.svc.current({ customerId: 'c2' })).state).toBe('not_earned');
  });

  it('reads no certificate id from the call (TC-CUS07-002-S01)', async () => {
    const { svc, certificates } = await make();
    await certificates.insert('t1', row({ id: 'mine' }));
    const v = await svc.current({ customerId: 'c1', certificateId: 'guess', tenantId: 't9' } as never);
    if (v.state !== 'earned') throw new Error('expected earned');
    expect(v.certificate.id).toBe('mine');
  });

  it('refuses a call with no customer (supporting)', async () => {
    const { svc } = await make();
    await expect(svc.current({ customerId: '' })).rejects.toThrow();
  });

  it('holds no mobile number and no attempt in what it gives (TC-CUS07-002-S03)', async () => {
    const { svc, certificates } = await make();
    await certificates.insert('t1', row());
    expect(JSON.stringify(await svc.current({ customerId: 'c1' }))).not.toMatch(/mobile|phone|attempt/i);
  });
});
