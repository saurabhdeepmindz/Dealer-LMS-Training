/**
 * @file    profile-not-found.exception.spec.ts
 * @module  Identity
 * @story   US-CUS01-006
 * @subtask ST-CUS01-006-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: ProfileNotFoundException is a standard refusal with status 404 and code PROFILE_NOT_FOUND; its fixed message holds no personal data and its
 * cause never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ProfileNotFoundException } from './profile-not-found.exception.js';

describe('ProfileNotFoundException', () => {
  it('is a BaseException refusal with status 404 and code PROFILE_NOT_FOUND', () => {
    const e = new ProfileNotFoundException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(404);
    expect(e.code).toBe('PROFILE_NOT_FOUND');
  });

  it('builds the standard body with a fixed message', () => {
    expect(new ProfileNotFoundException().toBody('req-12345678')).toEqual({ code: 'PROFILE_NOT_FOUND', message: ProfileNotFoundException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(ProfileNotFoundException.MESSAGE).toBe('The profile was not found.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new ProfileNotFoundException(new Error('customer 98XXXXXX12 code 123456 dealer d-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|123456|d-77/);
  });
});
