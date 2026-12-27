/**
 * @file    database.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-06
 * @tc      TC-CUS07-001-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository sends every value as a binding, puts the tenant filter first in every query, takes an advisory lock for the customer, inserts a
 * certificate once (a unique violation is a duplicate), revokes with one conditional update and never writes the serial or the signed code in an update. Tested as SQL text with
 * a recording runner (no database here; the run on a real test database is not done).
 */
import { describe, expect, it } from 'vitest';
import { CertificateRepository, DuplicateCertificateError } from './contract.js';
import { DatabaseCertificateRepository } from './database.js';

const stored = { id: 'c1', tenant_id: 't1', customer_id: 'u1', attempt_id: 'a1', serial: 'SR-2027-000001', signed_code: 'sig.1', status: 'issued', issued_on: new Date('2027-01-05T10:00:00.000Z'), holder_name: 'Asha K', dealer_name: null, certificate_name: 'Safety Ready certificate', issuer: 'Issuer', design_ref: 'default', language: 'en' };
const row = (over: Record<string, unknown> = {}) => ({ ...stored, issued_on: '2027-01-05T10:00:00.000Z', ...over }) as never;
const runnerOf = (rows: unknown[], rowCount: number | null = rows.length, fail?: unknown) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); if (fail) throw fail; return { rows, rowCount } as never; } } };
};

describe('DatabaseCertificateRepository', () => {
  it('is a CertificateRepository', () => {
    expect(new DatabaseCertificateRepository(runnerOf([]).runner)).toBeInstanceOf(CertificateRepository);
  });

  it('lockForCustomer takes one advisory lock for the tenant and customer, as one binding', async () => {
    const a = runnerOf([]);
    await new DatabaseCertificateRepository(a.runner).lockForCustomer('t1', 'u1');
    expect(a.calls[0]!.sql).toBe('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))');
    expect(a.calls[0]!.bindings).toEqual(['t1:u1']);
  });

  it('the reads filter by tenant first, bind every value and give the date as text', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseCertificateRepository(a.runner);
    expect((await repo.findCurrent('t1', "u1'; drop table certificate;--"))?.issued_on).toBe('2027-01-05T10:00:00.000Z');
    await repo.findOwned('t1', 'u1', 'c1');
    await repo.findBySerial('t1', 'SR-2027-000001');
    await repo.findForRender('t1', 'c1');
    expect(a.calls.map((c) => c.sql.replace(/^SELECT .* FROM certificate /, ''))).toEqual([
      'WHERE tenant_id = $1 AND customer_id = $2',
      'WHERE tenant_id = $1 AND customer_id = $2 AND id = $3',
      'WHERE tenant_id = $1 AND serial = $2',
      'WHERE tenant_id = $1 AND id = $2',
    ]);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(a.calls[0]!.bindings).toEqual(['t1', "u1'; drop table certificate;--"]);
  });

  it('a read that finds nothing gives nothing', async () => {
    expect(await new DatabaseCertificateRepository(runnerOf([]).runner).findCurrent('t1', 'u1')).toBeUndefined();
  });

  it('insert is one insert with fourteen bindings; a row for another tenant is refused; a unique violation is a duplicate', async () => {
    const a = runnerOf([stored]);
    await new DatabaseCertificateRepository(a.runner).insert('t1', row());
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO certificate \(id, tenant_id, customer_id, attempt_id, serial, signed_code, status, issued_on, holder_name, dealer_name, certificate_name, issuer, design_ref, language\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8::timestamptz, \$9, \$10, \$11, \$12, \$13, \$14\) RETURNING /);
    expect(a.calls[0]!.bindings).toHaveLength(14);
    await expect(new DatabaseCertificateRepository(runnerOf([stored]).runner).insert('t2', row())).rejects.toThrow(/another tenant/);
    const dup = runnerOf([], 0, Object.assign(new Error('duplicate key'), { code: '23505' }));
    await expect(new DatabaseCertificateRepository(dup.runner).insert('t1', row())).rejects.toBeInstanceOf(DuplicateCertificateError);
    const other = runnerOf([], 0, new Error('connection lost'));
    await expect(new DatabaseCertificateRepository(other.runner).insert('t1', row())).rejects.toThrow('connection lost');
  });

  it('listForTenant is tenant first, newest first, with the limit and offset as bindings, with or without a status', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseCertificateRepository(a.runner);
    await repo.listForTenant('t1', { limit: 20, offset: 40 });
    await repo.listForTenant('t1', { limit: 20, offset: 0, status: 'revoked' });
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 ORDER BY issued_on DESC, id LIMIT \$2 OFFSET \$3$/);
    expect(a.calls[0]!.bindings).toEqual(['t1', 20, 40]);
    expect(a.calls[1]!.sql).toMatch(/WHERE tenant_id = \$1 AND status = \$2 ORDER BY issued_on DESC, id LIMIT \$3 OFFSET \$4$/);
    expect(a.calls[1]!.bindings).toEqual(['t1', 'revoked', 20, 0]);
  });

  it('countByStatus groups the tenant rows by status', async () => {
    const a = runnerOf([{ status: 'issued', total: '4' }, { status: 'revoked', total: 1 }]);
    expect(await new DatabaseCertificateRepository(a.runner).countByStatus('t1')).toEqual({ issued: 4, revoked: 1 });
    expect(a.calls[0]!.sql).toBe('SELECT status, count(*) AS total FROM certificate WHERE tenant_id = $1 GROUP BY status');
  });

  it('markRevoked is one conditional update on the issued status that never touches the serial or the signed code', async () => {
    const a = runnerOf([], 1);
    expect(await new DatabaseCertificateRepository(a.runner).markRevoked('t1', 'c1')).toBe(1);
    expect(a.calls[0]!.sql).toBe("UPDATE certificate SET status = 'revoked' WHERE tenant_id = $1 AND id = $2 AND status = 'issued'");
    expect(a.calls[0]!.sql).not.toMatch(/serial|signed_code/);
    expect(await new DatabaseCertificateRepository(runnerOf([], null).runner).markRevoked('t1', 'c1')).toBe(0);
  });

  it('every query has the tenant as its first filter and no query text is built from input', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseCertificateRepository(a.runner);
    await repo.findCurrent('t1', 'u1');
    await repo.findOwned('t1', 'u1', 'c1');
    await repo.findBySerial('t1', 's');
    await repo.findForRender('t1', 'c1');
    await repo.listForTenant('t1', { limit: 5, offset: 0 });
    await repo.countByStatus('t1');
    await repo.markRevoked('t1', 'c1');
    for (const c of a.calls) { expect(c.sql).toContain('tenant_id = $1'); expect(c.sql).not.toMatch(/\$\{|' \+ /); }
  });
});
