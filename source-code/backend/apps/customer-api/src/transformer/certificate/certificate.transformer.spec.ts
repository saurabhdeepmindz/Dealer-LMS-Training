/**
 * @file    certificate.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-02
 * @tc      TC-CUS07-002-S03
 * @ac      AC-US-CUS07-002-12
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the answer of the certificate call holds only the fields of the contract (the certificate fields or the not-yet-earned steps); the mobile number, the
 * signed code, the attempt, the tenant and any other field of the input never comes out; a result that is not shaped as expected is refused.
 */
import { describe, expect, it } from 'vitest';
import { CertificateTransformer } from './certificate.transformer.js';

const earned = {
  state: 'earned' as const,
  certificate: { id: 'c-1', serial: 'SR-2027-000001', signedCode: '1.' + 'a'.repeat(64), holderName: 'Asha Rao', dealerName: 'North Motors', certificateName: 'Safety Ready certificate', issuer: 'Hero', issuedOn: '2027-03-01', status: 'issued' as const, language: 'en', checkLink: 'https://x.example.com/check?serial=SR-2027-000001', pdfState: 'READY' as const },
  design: { wording: 'Well done', logo: 'logo-1', designRef: 'default' },
};
const notEarned = { state: 'not_earned' as const, steps: [{ name: 'Awareness' as const, state: 'done' as const }, { name: 'Education' as const, state: 'open' as const }, { name: 'Assessment' as const, state: 'open' as const }], missing: ['Education', 'Assessment'] };

describe('CertificateTransformer.toView', () => {
  it('answers the earned certificate with its contract fields and no signed code (TC-CUS07-002-S03)', () => {
    const out = new CertificateTransformer().toView(earned);
    expect(out.data.state).toBe('ISSUED');
    expect(out.data.certificate).toEqual({ certificateId: 'c-1', certificateName: 'Safety Ready certificate', holderName: 'Asha Rao', issuedOn: '2027-03-01', serial: 'SR-2027-000001', issuer: 'Hero', programme: 'Safety Ready certificate', logo: 'logo-1', dealerName: 'North Motors', language: 'en', checkLink: 'https://x.example.com/check?serial=SR-2027-000001', pdfState: 'READY' });
    expect(Object.keys(out.data).sort()).toEqual(['certificate', 'state']);
    expect(JSON.stringify(out)).not.toContain('a'.repeat(64));
  });

  it('answers the not-yet-earned state with the steps and what is missing', () => {
    const out = new CertificateTransformer().toView(notEarned);
    expect(out).toEqual({ data: { state: 'NOT_EARNED', missing: [{ stage: 'Awareness', state: 'done' }, { stage: 'Education', state: 'open' }, { stage: 'Assessment', state: 'open' }] } });
  });

  it('never lets a mobile number, token or row field of the input come out (TC-CUS07-002-S03)', () => {
    const dirty = { ...earned, certificate: { ...earned.certificate, mobile: '9876543210', mobileNumber: '9876543210', tenant_id: 't1', attempt_id: 'a1', token: 'tok' } } as never;
    const out = JSON.stringify(new CertificateTransformer().toView(dirty));
    expect(out).not.toMatch(/9876543210|tenant_id|attempt_id|tok"|mobile|signedCode|status/);
  });

  it('refuses a result that is not shaped as expected', () => {
    const t = new CertificateTransformer();
    for (const bad of [null, undefined, 'x', {}, { state: 'other' }, { ...earned, certificate: undefined }, { ...earned, certificate: { ...earned.certificate, serial: '' } }, { ...earned, certificate: { ...earned.certificate, pdfState: 'X' } }, { state: 'not_earned' }]) {
      expect(() => t.toView(bad as never), JSON.stringify(bad)).toThrow(/CertificateTransformer/);
    }
  });
});
