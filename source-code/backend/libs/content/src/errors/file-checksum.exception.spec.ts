/**
 * @file    file-checksum.exception.spec.ts
 * @module  Content
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-14
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: FileChecksumException is the refusal of a stored picture or clip whose checksum no longer matches: a standard failure with status 409 and a fixed message that never names the file; the file and the checksums are kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { FileChecksumException } from './file-checksum.exception.js';

describe('FileChecksumException', () => {
  it('is a BaseException with status 409 and the standard code FILE_REFUSED', () => {
    const e = new FileChecksumException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([409, 'FILE_REFUSED']);
  });

  it('builds the standard body with a fixed message and no field', () => {
    expect(new FileChecksumException().toBody('req-12345678')).toEqual({ code: 'FILE_REFUSED', message: 'The stored file has changed and is not given out.', requestId: 'req-12345678', fields: [] });
  });

  it('keeps the file and the checksums for the log only and the body never carries them', () => {
    const e = new FileChecksumException('file pic-7 checksum differs');
    expect(e.cause).toBe('file pic-7 checksum differs');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/pic-7|differs/);
  });
});
