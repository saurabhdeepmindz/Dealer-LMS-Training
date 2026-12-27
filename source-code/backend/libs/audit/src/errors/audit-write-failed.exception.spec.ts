/**
 * @file    audit-write-failed.exception.spec.ts
 * @module  Audit
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-08
 * @tc      TC-PLT01-012-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: when the audit entry cannot be written the action is refused with a fixed 500 answer and no detail.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { AuditWriteFailedException } from './audit-write-failed.exception.js';

describe('AuditWriteFailedException', () => {
  it('is a BaseException refusal with status 500 and code AUDIT_WRITE_FAILED', () => {
    const e = new AuditWriteFailedException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(500);
    expect(e.code).toBe('AUDIT_WRITE_FAILED');
  });

  it('builds the standard body with a fixed message and no fields', () => {
    expect(new AuditWriteFailedException().toBody('req-12345678')).toEqual({
      code: 'AUDIT_WRITE_FAILED', message: AuditWriteFailedException.MESSAGE, requestId: 'req-12345678', fields: [],
    });
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new AuditWriteFailedException(new Error('insert into audit_entry failed for tenant t-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/audit_entry|t-77/);
  });
});
