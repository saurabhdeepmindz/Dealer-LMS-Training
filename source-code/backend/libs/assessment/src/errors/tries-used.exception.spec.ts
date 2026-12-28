/**
 * @file    tries-used.exception.spec.ts
 * @module  Assessment
 * @story   US-CUS06-002
 * @subtask ST-CUS06-002-BE-05
 * @tc      TC-CUS06-002-S04
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: TriesUsedException is the refusal of a new attempt when the tenant's limit of tries is reached (AC-SEC-CUS-15-01): a standard failure with status 409 and the code TRIES_USED; the body holds a fixed safe message and no personal data, and the reason is kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { TriesUsedException } from './tries-used.exception.js';

describe('TriesUsedException', () => {
  it('is a BaseException with status 409 and the code TRIES_USED', () => {
    const e = new TriesUsedException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([409, 'TRIES_USED']);
  });

  it('builds the standard body with a fixed message and no field', () => {
    const body = new TriesUsedException().toBody('req-12345678');
    expect(body).toEqual({ code: 'TRIES_USED', message: TriesUsedException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(body.message.length).toBeGreaterThan(10);
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new TriesUsedException('customer c-77 attempt a-12 tenant t-9');
    expect(e.cause).toBe('customer c-77 attempt a-12 tenant t-9');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/c-77|a-12|t-9/);
  });

  it('has a message with no digit, name or code value', () => {
    expect(TriesUsedException.MESSAGE).not.toMatch(/[0-9]/);
  });
});
