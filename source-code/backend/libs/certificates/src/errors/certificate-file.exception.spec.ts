/**
 * @file    certificate-file.exception.spec.ts
 * @module  Certificates
 * @story   US-CUS07-003
 * @subtask ST-CUS07-003-BE-05
 * @tc      TC-CUS07-003-S04
 * @ac      AC-US-CUS07-003-07
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: when the stored certificate file cannot be read or its checksum does not match, the refusal is the standard 503 body with a fixed message; the certificate
 * itself stays as it was and the body holds no file reference, checksum or path.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { CertificateFileException } from './certificate-file.exception.js';

describe('CertificateFileException', () => {
  it('is a BaseException with status 503 and code CERTIFICATE_FILE_UNAVAILABLE', () => {
    const e = new CertificateFileException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([503, 'CERTIFICATE_FILE_UNAVAILABLE']);
  });

  it('TC-CUS07-003-S04 builds the standard body with a fixed message', () => {
    expect(new CertificateFileException().toBody('req-12345678')).toEqual({ code: 'CERTIFICATE_FILE_UNAVAILABLE', message: 'The certificate file could not be read.', requestId: 'req-12345678', fields: [] });
  });

  it('TC-CUS07-003-S04 keeps the cause for the log only; the body never carries a file reference, a checksum or a path', () => {
    const e = new CertificateFileException(new Error('checksum ab12cd of certificates/t1/c1.pdf did not match'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/ab12cd|certificates\/t1|\.pdf/);
  });
});
