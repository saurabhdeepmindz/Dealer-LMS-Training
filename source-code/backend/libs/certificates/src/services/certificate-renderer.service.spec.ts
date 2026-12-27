/**
 * @file    certificate-renderer.service.spec.ts
 * @module  Certificates
 * @story   US-CUS07-011
 * @subtask ST-CUS07-011-BE-03
 * @tc      TC-CUS07-011-P01, E01, S02
 * @ac      AC-SEC-CUS-07-X-07
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the renderer gives the render port the certificate fields as plain text (markup in the tenant's name, logo or wording stays text and is never run or
 * changed into something else), the PDF in the customer's language, and a share picture with only the first name and last initial, the serial, the certificate name and the
 * check link; a port that answers wrongly is refused.
 */
import { describe, expect, it } from 'vitest';
import { CertificateRenderer } from './certificate-renderer.service.js';
import { CheckLinkService } from './check-link.service.js';
import { StubPdfRender } from '../ports/pdf-render.fakes.js';
import { Certificate } from '../models/certificate.model.js';

const cert = Certificate.from({
  id: 'cert-1', tenant_id: 't1', customer_id: 'c1', attempt_id: 'a1', serial: 'SR-2027-000001', signed_code: '1.' + 'a'.repeat(64), status: 'issued',
  issued_on: '2027-03-01', holder_name: 'Asha Kumari Rao', dealer_name: 'North Motors', certificate_name: 'Safety Ready certificate', issuer: 'Hero', design_ref: 'default', language: 'hi',
});
const design = { certificateName: 'Safety Ready certificate', wording: 'Well done', logo: 'logo-1', designRef: 'default', issuer: 'Hero' };
const make = () => {
  const port = new StubPdfRender();
  return { port, r: new CertificateRenderer(port, new CheckLinkService(), 'https://lms.example.com') };
};

describe('CertificateRenderer', () => {
  it('makes the pdf in the language of the customer with the certificate fields as text (TC-CUS07-011-P01, E01)', async () => {
    const { r, port } = make();
    const out = await r.renderPdf(cert, design);
    expect(out.contentType).toBe('application/pdf');
    expect(port.calls[0]!.kind).toBe('pdf');
    expect(port.calls[0]!.language).toBe('hi');
    expect(port.calls[0]!.fields).toMatchObject({ holderName: 'Asha Kumari Rao', dealerName: 'North Motors', serial: 'SR-2027-000001', issuedOn: '2027-03-01', wording: 'Well done', logo: 'logo-1' });
  });

  it('prints markup in the tenant name, logo or wording as plain text and never changes it into something that runs (TC-CUS07-011-S02)', async () => {
    const { r, port } = make();
    const evil = '<script>alert(1)</script><img src=x onerror=alert(2)>';
    await r.renderPdf(cert, { ...design, wording: evil, logo: evil, certificateName: evil });
    const f = port.calls[0]!.fields;
    for (const k of ['wording', 'logo', 'certificateName']) {
      expect(typeof f[k]).toBe('string');
      expect(f[k]).toBe(evil);
    }
  });

  it('removes control characters and cuts very long text', async () => {
    const { r, port } = make();
    await r.renderPdf(cert, { ...design, wording: 'a\u0000b\u0007c' + 'x'.repeat(2000) });
    const w = port.calls[0]!.fields.wording!;
    expect(w).not.toMatch(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/);
    expect(w.length).toBeLessThanOrEqual(500);
  });

  it('makes the share picture with first name and last initial, serial, certificate name and check link only', async () => {
    const { r, port } = make();
    const out = await r.renderShareImage(cert, design);
    expect(out.contentType).toBe('image/png');
    const c = port.calls[0]!;
    expect(c.kind).toBe('share_image');
    expect(c.fields).toEqual({ holderName: 'Asha R.', serial: 'SR-2027-000001', certificateName: 'Safety Ready certificate', checkLink: 'https://lms.example.com/check?serial=SR-2027-000001' });
    expect(JSON.stringify(c)).not.toMatch(/North Motors|Kumari|mobile/i);
  });

  it('refuses an answer of the port that is not a real file of the right type', async () => {
    const bad = new CertificateRenderer({ async render() { return { bytes: new Uint8Array(0), contentType: 'application/pdf' }; } }, new CheckLinkService(), 'https://lms.example.com');
    await expect(bad.renderPdf(cert, design)).rejects.toThrow(/CertificateRenderer/);
  });
});
