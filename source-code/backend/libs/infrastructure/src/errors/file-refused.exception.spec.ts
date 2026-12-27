/**
 * @file    file-refused.exception.spec.ts
 * @module  Infrastructure
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-09
 * @tc      TC-PLT01-004-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a refused file is the standard failure: 422 for a file that cannot be accepted (type, size, name, damaged,
 * empty), 409 for a stored file that changed, 404 for a file that is not there; the text is fixed and never names the file.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { FileRefusedException } from './file-refused.exception.js';
import type { FileRefusalReason } from './file-refused.exception.js';

describe('FileRefusedException', () => {
  it.each<[FileRefusalReason, number]>([
    ['type', 422],
    ['size', 422],
    ['name', 422],
    ['damaged', 422],
    ['empty', 422],
    ['changed', 409],
    ['missing', 404],
  ])('the reason %s answers with status %i', (reason, status) => {
    const e = new FileRefusedException(reason);
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(status);
    expect(e.code).toBe('FILE_REFUSED');
    expect(e.reason).toBe(reason);
  });

  it('builds the standard body with one fixed text per reason and the field `file`', () => {
    const body = new FileRefusedException('type').toBody('req-12345678');
    expect(body).toEqual({
      code: 'FILE_REFUSED',
      message: FileRefusedException.MESSAGE,
      requestId: 'req-12345678',
      fields: [{ field: 'file', message: 'This kind of file is not allowed.' }],
    });
  });

  it('never carries the file name, the bytes or the size in the body (they go to the log through detail)', () => {
    const e = new FileRefusedException('size', { name: 'secret-plan.xlsx', size: 123456789, limit: 1000 });
    const text = JSON.stringify(e.toBody('r'));
    expect(text).not.toMatch(/secret-plan|123456789|1000/);
    expect(e.detail).toEqual({ name: 'secret-plan.xlsx', size: 123456789, limit: 1000 });
  });

  it('the detail keeps only a cut name without control characters', () => {
    const e = new FileRefusedException('name', { name: `a\r\n${'b'.repeat(500)}` });
    expect(e.detail?.name).toBeDefined();
    expect(e.detail?.name?.length).toBeLessThanOrEqual(100);
    expect(e.detail?.name).not.toMatch(/[\r\n]/);
  });
});
