/**
 * @file    certificate-issue-failed.exception.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-14
 * @tc      TC-CUS07-001-S03
 * @ac      AC-US-CUS07-001-10
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: when issuing the certificate fails, the named failure is the standard 500 body with a fixed message; the caller's transaction rolls back because it is
 * thrown, and the body holds no name, number, serial or key.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { CertificateIssueFailedException } from './certificate-issue-failed.exception.js';

describe('CertificateIssueFailedException', () => {
  it('is a BaseException with status 500 and code CERTIFICATE_ISSUE_FAILED', () => {
    const e = new CertificateIssueFailedException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([500, 'CERTIFICATE_ISSUE_FAILED']);
  });

  it('TC-CUS07-001-S03 builds the standard body with a fixed message and no personal data', () => {
    expect(new CertificateIssueFailedException().toBody('req-12345678')).toEqual({ code: 'CERTIFICATE_ISSUE_FAILED', message: 'The certificate could not be issued.', requestId: 'req-12345678', fields: [] });
  });

  it('TC-CUS07-001-S03 keeps the cause for the log only; the body never carries a serial, a mobile number or a key', () => {
    const e = new CertificateIssueFailedException(new Error('insert failed for 98XXXXXX12 serial SR-2027-000123 key k-secret'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|SR-2027|k-secret/);
  });
});
