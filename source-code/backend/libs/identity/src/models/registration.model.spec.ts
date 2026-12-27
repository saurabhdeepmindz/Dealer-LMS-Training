/**
 * @file    registration.model.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the registration keeps its columns, holds the name and number only as encrypted text, refuses any other column, an unknown status or device kind, and is read inside one tenant.
 */
import { describe, expect, it } from 'vitest';
import { Registration } from './registration.model.js';

const row = (over: Record<string, unknown> = {}) => ({
  id: 'r1', tenant_id: 't1', handle_hash: 'hh', dealer_id: 'd1', device_kind: 'phone', language: 'en', name_encrypted: 'k1.a.b', mobile_encrypted: 'k1.c.d', mobile_hash: 'mh', customer_id: null, status: 'new', created_at: '2026-12-27T10:00:00.000Z', ...over,
}) as never;

describe('Registration', () => {
  it('keeps the twelve columns of the table and an empty customer until the code is checked', () => {
    const r = Registration.from(row());
    expect(Object.keys(r)).toEqual(expect.arrayContaining(['id', 'tenant_id', 'handle_hash', 'dealer_id', 'device_kind', 'language', 'name_encrypted', 'mobile_encrypted', 'mobile_hash', 'customer_id', 'status', 'created_at']));
    expect(r.customer_id).toBeNull();
    expect(Registration.tableName).toBe('registration');
  });

  it('accepts each status and each device kind, and a customer id', () => {
    for (const status of ['new', 'code-requested', 'used']) expect(Registration.from(row({ status })).status).toBe(status);
    for (const device_kind of ['kiosk', 'phone']) expect(Registration.from(row({ device_kind })).device_kind).toBe(device_kind);
    expect(Registration.from(row({ customer_id: 'cu1', status: 'used' })).customer_id).toBe('cu1');
  });

  it('refuses a plain name, a plain mobile number, a document number or any other column', () => {
    for (const extra of [{ name: 'Asha' }, { mobile: '9876543210' }, { aadhaar: '1' }, { child_name: 'x' }, { face: 'x' }]) expect(() => Registration.from(row(extra))).toThrow(/not part of a registration/);
  });

  it('refuses a missing or blank value, an unknown status or kind, a blank customer id and a bad date', () => {
    for (const f of ['id', 'tenant_id', 'handle_hash', 'dealer_id', 'language', 'name_encrypted', 'mobile_encrypted', 'mobile_hash']) {
      expect(() => Registration.from(row({ [f]: '' }))).toThrow(new RegExp(f));
      expect(() => Registration.from(row({ [f]: undefined }))).toThrow(new RegExp(f));
    }
    expect(() => Registration.from(row({ status: 'done' }))).toThrow(/status/);
    expect(() => Registration.from(row({ device_kind: 'tablet' }))).toThrow(/kiosk or phone/);
    expect(() => Registration.from(row({ customer_id: ' ' }))).toThrow(/customer_id/);
    expect(() => Registration.from(row({ created_at: 'soon' }))).toThrow(/created_at/);
    expect(() => Registration.from(null as never)).toThrow(/missing/);
  });

  it('is read inside one tenant (BaseModel.forTenant)', () => {
    expect(typeof Registration.forTenant).toBe('function');
  });
});
