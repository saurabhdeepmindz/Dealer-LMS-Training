/**
 * @file    certificate-file.model.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the certificate file record (the PDF or the share image) keeps its columns and nothing else, knows its kind and state, and every read goes through the
 * tenant filter.
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { CertificateFile, CERTIFICATE_FILE_COLUMNS } from './certificate-file.model.js';

const row = (over: Record<string, unknown> = {}) =>
  ({ id: 'f1', tenant_id: 't1', certificate_id: 'c1', kind: 'pdf', file_ref: null, checksum: null, state: 'pending', attempts: 0, ...over }) as never;

describe('CertificateFile', () => {
  it('keeps the columns of the table and nothing else', () => {
    const f = CertificateFile.from(row());
    expect(Object.keys(f).filter((k) => k !== 'unit_id').sort()).toEqual([...CERTIFICATE_FILE_COLUMNS].sort());
    expect(CertificateFile.tableName).toBe('certificate_file');
  });

  it('knows the two kinds and the three states', () => {
    for (const kind of ['pdf', 'share_image']) expect(CertificateFile.from(row({ kind })).kind).toBe(kind);
    for (const state of ['pending', 'ready', 'failed']) expect(CertificateFile.from(row({ state, file_ref: 'f/1', checksum: 'ab12' })).state).toBe(state);
  });

  it('a ready file has a file reference and a checksum; a pending or failed one has none needed', () => {
    expect(() => CertificateFile.from(row({ state: 'ready' }))).toThrow(/file_ref/);
    expect(() => CertificateFile.from(row({ state: 'ready', file_ref: 'f/1' }))).toThrow(/checksum/);
    expect(CertificateFile.from(row({ state: 'ready', file_ref: 'f/1', checksum: 'ab12' })).isReady()).toBe(true);
    expect(CertificateFile.from(row({ state: 'failed' })).isReady()).toBe(false);
  });

  it('refuses an unknown kind or state, a bad attempts count, a missing id and a column that is not part of the table', () => {
    expect(() => CertificateFile.from(row({ kind: 'zip' }))).toThrow(/kind/);
    expect(() => CertificateFile.from(row({ state: 'done' }))).toThrow(/state/);
    for (const attempts of [-1, 1.5, '1', null]) expect(() => CertificateFile.from(row({ attempts }))).toThrow(/attempts/);
    for (const f of ['id', 'tenant_id', 'certificate_id']) expect(() => CertificateFile.from(row({ [f]: '' }))).toThrow(new RegExp(f));
    expect(() => CertificateFile.from(row({ mobile: '1' }))).toThrow(/not part of a certificate file record/);
    expect(() => CertificateFile.from(null as never)).toThrow(/missing/);
  });

  it('is read inside one tenant: forTenant adds the tenant condition', () => {
    const where: unknown[][] = [];
    const q = { where: (...a: unknown[]) => { where.push(a); return q; } };
    new TenantContext().run({ tenantId: 't1' } as never, () => CertificateFile.forTenant(q));
    expect(where).toContainEqual(['tenant_id', 't1']);
  });
});
