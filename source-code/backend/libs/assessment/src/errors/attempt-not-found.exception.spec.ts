/**
 * @file    attempt-not-found.exception.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-003-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AttemptNotFoundException is the one answer (404) for an attempt that does not exist and for an attempt of another customer, so a caller cannot tell the two apart. The body is the standard one with a fixed message; the reason is kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { AttemptNotFoundException } from './attempt-not-found.exception.js';

describe('AttemptNotFoundException', () => {
  it('is a BaseException with status 404 and the code NOT_FOUND', () => {
    const e = new AttemptNotFoundException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([404, 'NOT_FOUND']);
  });

  it('builds the standard body with a fixed message and no field', () => {
    expect(new AttemptNotFoundException().toBody('req-12345678')).toEqual({ code: 'NOT_FOUND', message: AttemptNotFoundException.MESSAGE, requestId: 'req-12345678', fields: [] });
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new AttemptNotFoundException('another customer owns this attempt');
    expect(JSON.stringify(e.toBody('req-12345678'))).not.toContain('another customer');
    expect(e.cause).toBe('another customer owns this attempt');
  });
});
