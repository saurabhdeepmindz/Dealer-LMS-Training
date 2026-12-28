/**
 * @file    certificate-issuer.port.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-10
 * @tc      supporting contract test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: CertificateIssuerPort is the door the submit step calls inside its transaction to issue a certificate, and the door the result step reads the current one through. The checks fix the answer shape and the door check.
 */
import { describe, expect, it } from 'vitest';
import { CERTIFICATE_ISSUER_METHODS, isCertificateIssuerPort, isIssuedCertificate } from './certificate-issuer.port.js';

describe('CertificateIssuerPort shapes', () => {
  it('names the two methods of the door', () => {
    expect([...CERTIFICATE_ISSUER_METHODS]).toEqual(['issueIfEligible', 'currentFor']);
  });

  it('accepts an issued certificate with an id and a serial', () => {
    expect(isIssuedCertificate({ certificateId: 'c-1', serial: 'CERT-0001' })).toBe(true);
    expect(isIssuedCertificate({ certificateId: 'c-1', serial: '' })).toBe(false);
    expect(isIssuedCertificate(undefined)).toBe(false);
  });

  it('knows an object that has both methods', () => {
    expect(isCertificateIssuerPort({ issueIfEligible: async () => undefined, currentFor: async () => null })).toBe(true);
    expect(isCertificateIssuerPort({ issueIfEligible: async () => undefined })).toBe(false);
  });
});
