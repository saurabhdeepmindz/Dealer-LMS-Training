/**
 * @file    access-denied.exception.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-15
 * @tc      TC-PLT01-001-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a refusal is the standard 403 with one fixed text; it never says which right was missing or whether the item exists.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { AccessDeniedException } from './access-denied.exception.js';

describe('AccessDeniedException', () => {
  it('is a BaseException refusal with status 403 and code ACCESS_DENIED', () => {
    const e = new AccessDeniedException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(403);
    expect(e.code).toBe('ACCESS_DENIED');
  });

  it('builds the standard body with a fixed message and no fields', () => {
    expect(new AccessDeniedException().toBody('req-12345678')).toEqual({
      code: 'ACCESS_DENIED',
      message: AccessDeniedException.MESSAGE,
      requestId: 'req-12345678',
      fields: [],
    });
  });

  it('keeps the reason for the log but never puts it in the body', () => {
    const e = new AccessDeniedException(new Error('permission course.write missing for user u-9 in tenant t-2'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/course\.write|u-9|t-2|permission/);
  });

  it('has the same answer whether the item exists or not', () => {
    expect(new AccessDeniedException().toBody('r')).toEqual(new AccessDeniedException(new Error('item missing')).toBody('r'));
  });
});
