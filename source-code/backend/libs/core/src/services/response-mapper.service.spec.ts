/**
 * @file    response-mapper.service.spec.ts
 * @module  Core
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: checks that a response built from a stored record never carries a sensitive value.
 */
import { describe, expect, it } from 'vitest';
import { ResponseMapper } from './response-mapper.service.js';

describe('ResponseMapper', () => {
  const mapper = new ResponseMapper();
  const entity = {
    id: 'u-1',
    name: 'Asha',
    passwordHash: '$2b$10$abcdefg',
    refresh_token: 'rt-1',
    mobileNumber: '+91 98765 43210',
    profile: { city: 'Pune', apiKey: 'k-1', otp: '123456' },
    internalNote: 'not for the answer',
  };

  /**
   * @tc TC-PLT01-011-S01
   * @ac AC-US-PLT01-011-01
   * @owasp A02 AC-SEC-PLT-10
   * Given a record with sensitive fields, when it is mapped to a response, then they are masked or left out.
   */
  it('TC-PLT01-011-S01 leaves sensitive fields out and masks the mobile number', () => {
    const out = mapper.map(entity, ['id', 'name', 'passwordHash', 'refresh_token', 'mobileNumber', 'profile']);
    const text = JSON.stringify(out);
    for (const secret of ['$2b$10$abcdefg', 'rt-1', 'k-1', '123456', '98765']) expect(text).not.toContain(secret);
    expect(out.mobileNumber).toBe('******3210');
    expect(out.name).toBe('Asha');
    expect((out.profile as Record<string, unknown>).city).toBe('Pune');
  });

  it('returns only the fields named in the shape', () => {
    expect(mapper.map(entity, ['id', 'name'])).toEqual({ id: 'u-1', name: 'Asha' });
  });

  it('renames a field when the shape is a name map', () => {
    expect(mapper.map(entity, { userId: 'id', fullName: 'name', secretOut: 'passwordHash' })).toEqual({
      userId: 'u-1',
      fullName: 'Asha',
    });
  });

  it('skips a field the record does not have', () => {
    expect(mapper.map(entity, ['id', 'missing'])).toEqual({ id: 'u-1' });
  });

  it('leaves sensitive fields out of every item of a list', () => {
    const out = mapper.mapList([entity, entity], ['id', 'profile']);
    expect(JSON.stringify(out)).not.toContain('k-1');
    expect(out).toHaveLength(2);
  });
});
