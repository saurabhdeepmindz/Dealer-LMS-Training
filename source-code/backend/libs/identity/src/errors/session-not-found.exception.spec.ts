/**
 * @file    session-not-found.exception.spec.ts
 * @module  Identity
 * @story   US-CUS02-001
 * @subtask ST-CUS02-001-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: SessionNotFoundException is a standard refusal with status 404 and code SESSION_NOT_FOUND; its fixed message holds no personal data and its
 * cause never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { SessionNotFoundException } from './session-not-found.exception.js';

describe('SessionNotFoundException', () => {
  it('is a BaseException refusal with status 404 and code SESSION_NOT_FOUND', () => {
    const e = new SessionNotFoundException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(404);
    expect(e.code).toBe('SESSION_NOT_FOUND');
  });

  it('builds the standard body with a fixed message', () => {
    expect(new SessionNotFoundException().toBody('req-12345678')).toEqual({ code: 'SESSION_NOT_FOUND', message: SessionNotFoundException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(SessionNotFoundException.MESSAGE).toBe('The session was not found.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new SessionNotFoundException(new Error('customer 98XXXXXX12 code 123456 session s-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|123456|s-77/);
  });
});
