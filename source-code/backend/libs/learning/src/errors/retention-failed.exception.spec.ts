/**
 * @file    retention-failed.exception.spec.ts
 * @module  Learning
 * @story   US-CUS02-006
 * @subtask ST-CUS02-006-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: RetentionFailedException is a standard failure with status 500 and code RETENTION_FAILED; its fixed message holds no personal data, no tenant and no
 * count, and its cause is kept for the log only and never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { RetentionFailedException } from './retention-failed.exception.js';

describe('RetentionFailedException', () => {
  it('is a BaseException with status 500 and code RETENTION_FAILED', () => {
    const e = new RetentionFailedException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(500);
    expect(e.code).toBe('RETENTION_FAILED');
  });
  it('builds the standard body with a fixed message', () => {
    expect(new RetentionFailedException().toBody('req-12345678')).toEqual({ code: 'RETENTION_FAILED', message: RetentionFailedException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(RetentionFailedException.MESSAGE).toBe('The removal of old progress failed.');
  });
  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new RetentionFailedException(new Error('delete failed for customer 98XXXXXX12 tenant acme row l-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|acme|l-77/);
  });
});
