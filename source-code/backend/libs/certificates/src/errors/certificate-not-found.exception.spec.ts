/**
 * @file    certificate-not-found.exception.spec.ts
 * @module  Certificates
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-07
 * @tc      TC-CUS07-002-S01
 * @ac      AC-US-CUS07-002-10
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the not-found refusal of the certificate routes is the standard 404 body with a fixed message; it is the same for another customer's certificate, another
 * tenant's certificate and an id that never existed, and it holds no personal data.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { CertificateNotFoundException } from './certificate-not-found.exception.js';

describe('CertificateNotFoundException', () => {
  it('is a BaseException with status 404 and the standard code NOT_FOUND', () => {
    const e = new CertificateNotFoundException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([404, 'NOT_FOUND']);
  });

  it('TC-CUS07-002-S01 builds the standard body with a fixed message', () => {
    expect(new CertificateNotFoundException().toBody('req-12345678')).toEqual({ code: 'NOT_FOUND', message: 'The item was not found.', requestId: 'req-12345678', fields: [] });
  });

  it('TC-CUS07-002-S01 gives the same body whatever the reason (another customer, another tenant, a made-up id): nothing tells them apart', () => {
    const bodies = [new CertificateNotFoundException(), new CertificateNotFoundException('another customer c-77'), new CertificateNotFoundException('tenant t-9')].map((e) => JSON.stringify(e.toBody('r')));
    expect(new Set(bodies).size).toBe(1);
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new CertificateNotFoundException('serial SR-2027-000123 of customer 98XXXXXX12');
    expect(e.cause).toBe('serial SR-2027-000123 of customer 98XXXXXX12');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/SR-2027|98XXXXXX12/);
  });
});
