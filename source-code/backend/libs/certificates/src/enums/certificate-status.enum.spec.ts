/**
 * @file    certificate-status.enum.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the certificate has two statuses, issued and revoked, and the file has the states pending, ready and failed; a name outside the list is not a status.
 */
import { describe, expect, it } from 'vitest';
import { CERTIFICATE_STATUSES, CertificateStatus, FILE_STATES, isCertificateStatus, isFileState } from './certificate-status.enum.js';

describe('CertificateStatus', () => {
  it('lists issued and revoked, in the order of the life of a certificate', () => {
    expect(CERTIFICATE_STATUSES).toEqual(['issued', 'revoked']);
    expect(CertificateStatus.ISSUED).toBe('issued');
    expect(CertificateStatus.REVOKED).toBe('revoked');
  });

  it('knows a status by exact name only', () => {
    expect(isCertificateStatus('issued')).toBe(true);
    expect(isCertificateStatus('revoked')).toBe(true);
    for (const bad of ['Issued', 'not_earned', '', 'constructor', '__proto__', null, undefined, 1]) expect(isCertificateStatus(bad)).toBe(false);
  });

  it('lists the three file states and refuses a name outside them', () => {
    expect(FILE_STATES).toEqual(['pending', 'ready', 'failed']);
    expect(isFileState('ready')).toBe(true);
    expect(isFileState('done')).toBe(false);
    expect(isFileState(undefined)).toBe(false);
  });

  it('cannot be changed at run time', () => {
    expect(Object.isFrozen(CertificateStatus)).toBe(true);
    expect(Object.isFrozen(CERTIFICATE_STATUSES)).toBe(true);
    expect(Object.isFrozen(FILE_STATES)).toBe(true);
  });
});
