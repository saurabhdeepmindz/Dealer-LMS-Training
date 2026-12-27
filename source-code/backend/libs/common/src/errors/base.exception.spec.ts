/**
 * @file    base.exception.spec.ts
 * @module  Common
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: checks the standard failure body that every exception of the platform produces.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from './base.exception.js';

describe('BaseException', () => {
  /**
   * @tc TC-PLT01-011-S03
   * @ac AC-US-PLT01-011-03
   * @owasp A05 AC-SEC-PLT-30
   * Given any failure, when the body is built, then it is code, message, requestId and fields only.
   */
  it('TC-PLT01-011-S03 builds the standard body with code, message, requestId and fields only', () => {
    const e = new BaseException('FORBIDDEN', 'You do not have the right for this action.', 403);
    const body = e.toBody('req-1');
    expect(body).toEqual({ code: 'FORBIDDEN', message: 'You do not have the right for this action.', requestId: 'req-1', fields: [] });
    expect(Object.keys(body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(e.status).toBe(403);
  });

  it('TC-PLT01-011-S03 never puts the stack, the cause or a path in the body', () => {
    const cause = new Error('connection to postgres://user:pw@db:5432 failed at /app/node_modules/pg/lib/client.js:12:3');
    const e = new BaseException('INTERNAL_ERROR', 'Something went wrong.', 500, [], cause);
    const text = JSON.stringify(e.toBody('req-2'));
    for (const leak of ['postgres', 'node_modules', '/app', 'client.js', 'stack', 'at ']) expect(text).not.toContain(leak);
    expect(e.cause).toBe(cause);
  });

  it('carries the field messages of a validation failure', () => {
    const e = new BaseException('VALIDATION_FAILED', 'Check the fields.', 422, [{ field: 'email', message: 'Not a valid email.' }]);
    expect(e.toBody('r').fields).toEqual([{ field: 'email', message: 'Not a valid email.' }]);
  });

  it('is an Error, keeps the class name and a copy of the fields cannot change the body', () => {
    const fields = [{ field: 'a', message: 'b' }];
    const e = new BaseException('X', 'y', 400, fields);
    fields.push({ field: 'c', message: 'd' });
    expect(e).toBeInstanceOf(Error);
    expect(e.name).toBe('BaseException');
    expect(e.toBody('r').fields).toHaveLength(1);
  });
});
