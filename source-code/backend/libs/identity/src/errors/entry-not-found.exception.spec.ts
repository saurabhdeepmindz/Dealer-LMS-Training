/**
 * @file    entry-not-found.exception.spec.ts
 * @module  Identity
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-12
 * @tc      TC-CUS01-001-J03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: EntryNotFoundException is a standard refusal with status 404 and code ENTRY_NOT_FOUND; its fixed message holds no personal data and its
 * cause never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { EntryNotFoundException } from './entry-not-found.exception.js';

describe('EntryNotFoundException', () => {
  it('is a BaseException refusal with status 404 and code ENTRY_NOT_FOUND', () => {
    const e = new EntryNotFoundException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(404);
    expect(e.code).toBe('ENTRY_NOT_FOUND');
  });

  it('builds the standard body with a fixed message', () => {
    expect(new EntryNotFoundException().toBody('req-12345678')).toEqual({ code: 'ENTRY_NOT_FOUND', message: EntryNotFoundException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(EntryNotFoundException.MESSAGE).toBe('This link is not valid. Ask the dealer for a new one.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new EntryNotFoundException(new Error('customer 98XXXXXX12 code 123456 dealer d-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|123456|d-77/);
  });
});
