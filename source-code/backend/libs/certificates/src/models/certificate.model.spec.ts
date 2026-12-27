/**
 * @file    certificate.model.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the certificate record keeps its columns and nothing else (no mobile number), refuses a missing or bad value, tells issued from revoked, and every read
 * goes through the tenant filter.
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { Certificate, CERTIFICATE_COLUMNS } from './certificate.model.js';

const row = (over: Record<string, unknown> = {}) =>
  ({ id: 'c1', tenant_id: 't1', customer_id: 'u1', attempt_id: 'a1', serial: 'SR-2027-000123', signed_code: 'sig.abc', status: 'issued', issued_on: '2027-01-05', holder_name: 'Asha K', dealer_name: 'North Motors', certificate_name: 'Safety Ready certificate', issuer: 'Hero MotoCorp', design_ref: 'design-1', language: 'en', ...over }) as never;

describe('Certificate', () => {
  it('keeps the columns of the table and nothing else', () => {
    const c = Certificate.from(row());
    expect(Object.keys(c).filter((k) => k !== 'unit_id').sort()).toEqual([...CERTIFICATE_COLUMNS].sort());
    expect(Certificate.tableName).toBe('certificate');
  });

  it('refuses a column that is not part of the table (a mobile number, a session value, a score)', () => {
    for (const extra of [{ mobile: '9876543210' }, { session_id: 's1' }, { score: 9 }]) expect(() => Certificate.from(row(extra))).toThrow(/not part of a certificate record/);
  });

  it('refuses a missing or bad value, naming the field', () => {
    for (const f of ['id', 'tenant_id', 'customer_id', 'attempt_id', 'serial', 'signed_code', 'holder_name', 'certificate_name', 'issuer', 'design_ref', 'language']) {
      expect(() => Certificate.from(row({ [f]: '' })), f).toThrow(new RegExp(f));
    }
    expect(() => Certificate.from(row({ status: 'not_earned' }))).toThrow(/status/);
    expect(() => Certificate.from(row({ issued_on: 'yesterday' }))).toThrow(/issued_on/);
    expect(() => Certificate.from(row({ dealer_name: 5 }))).toThrow(/dealer_name/);
    expect(() => Certificate.from(null as never)).toThrow(/missing/);
  });

  it('the dealer is optional (none is kept as null)', () => {
    expect(Certificate.from(row({ dealer_name: null })).dealer_name).toBeNull();
  });

  it('isIssued is true for an issued certificate and false for a revoked one', () => {
    expect(Certificate.from(row()).isIssued()).toBe(true);
    expect(Certificate.from(row({ status: 'revoked' })).isIssued()).toBe(false);
  });

  it('is read inside one tenant: forTenant adds the tenant condition', () => {
    const where: unknown[][] = [];
    const q = { where: (...a: unknown[]) => { where.push(a); return q; } };
    new TenantContext().run({ tenantId: 't1' } as never, () => Certificate.forTenant(q));
    expect(where).toContainEqual(['tenant_id', 't1']);
  });
});
