/**
 * @file    tenant-not-ready.exception.spec.ts
 * @module  Reports
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a tenant that is not ready is refused with the standard error, status 409, a fixed message, and the missing items
 * named as fields; no name, number or other value is in the message.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { TenantNotReadyException } from './tenant-not-ready.exception.js';

describe('TenantNotReadyException', () => {
  it('is a BaseException refusal with status 409 and code TENANT_NOT_READY', () => {
    const e = new TenantNotReadyException(['branding']);
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(409);
    expect(e.code).toBe('TENANT_NOT_READY');
    expect(e.missing).toEqual(['branding']);
  });

  it('builds the standard body: a fixed message and one field for each missing item', () => {
    const body = new TenantNotReadyException(['branding', 'published-lesson']).toBody('req-12345678');
    expect(body).toEqual({
      code: 'TENANT_NOT_READY', message: TenantNotReadyException.MESSAGE, requestId: 'req-12345678',
      fields: [{ field: 'branding', message: 'This is not set up yet.' }, { field: 'published-lesson', message: 'This is not set up yet.' }],
    });
    expect(TenantNotReadyException.MESSAGE).toBe('The tenant is not ready to open yet.');
  });

  it('keeps only item names made of lower-case letters and dashes, so no name, number or code value reaches the body', () => {
    const e = new TenantNotReadyException(['languages', 'Tenant 42 (Acme)', 'dealer', 'x'.repeat(80), '']);
    expect(e.missing).toEqual(['languages', 'dealer']);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/42|Acme/);
  });

  it('keeps the cause for the log only', () => {
    const e = new TenantNotReadyException(['dealer'], new Error('tenant t-77 has no row'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toContain('t-77');
  });
});
