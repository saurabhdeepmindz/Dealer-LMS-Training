/**
 * @file    customer.model.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the customer keeps its columns, holds the name and number only as encrypted text, refuses any other column and is read inside one tenant.
 */
import { describe, expect, it } from 'vitest';
import { Customer } from './customer.model.js';

const row = (over: Record<string, unknown> = {}) => ({
  id: 'cu1', tenant_id: 't1', customer_code: 'CUS-000001', dealer_id: 'd1', name_encrypted: 'v1:abc', mobile_encrypted: 'v1:def', mobile_hash: 'h'.repeat(64), language: 'en', created_at: '2026-12-27T10:00:00.000Z', ...over,
}) as never;

describe('Customer', () => {
  it('keeps the nine columns of the table', () => {
    const c = Customer.from(row());
    expect(Object.keys(c)).toEqual(expect.arrayContaining(['created_at', 'customer_code', 'dealer_id', 'id', 'language', 'mobile_encrypted', 'mobile_hash', 'name_encrypted', 'tenant_id']));
    expect(Customer.tableName).toBe('customer');
  });

  it('refuses a plain name, a plain mobile number or any other column', () => {
    for (const extra of [{ name: 'Asha' }, { mobile: '9876543210' }, { aadhaar: '1' }, { child_name: 'x' }]) expect(() => Customer.from(row(extra))).toThrow(/not part of a customer/);
  });

  it('refuses a missing or blank value and a bad date', () => {
    for (const f of ['id', 'tenant_id', 'customer_code', 'dealer_id', 'name_encrypted', 'mobile_encrypted', 'mobile_hash', 'language']) {
      expect(() => Customer.from(row({ [f]: '' }))).toThrow(new RegExp(f));
      expect(() => Customer.from(row({ [f]: undefined }))).toThrow(new RegExp(f));
    }
    expect(() => Customer.from(row({ created_at: 'yesterday' }))).toThrow(/created_at/);
    expect(() => Customer.from(null as never)).toThrow(/missing/);
  });

  it('is read inside one tenant (BaseModel.forTenant)', () => {
    expect(typeof Customer.forTenant).toBe('function');
    expect(Customer.from(row()).tenant_id).toBe('t1');
  });
});
