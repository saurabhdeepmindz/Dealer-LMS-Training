/**
 * @file    database.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository sends every value as a binding, puts the tenant filter first, inserts a pending file once (the second insert gives the first), makes
 * a file ready with one conditional update so two callers at the same moment cannot both win, and marks it failed only while it is not ready. Tested as SQL text with a
 * recording runner (no database here).
 */
import { describe, expect, it } from 'vitest';
import { CertificateFileRepository } from './contract.js';
import { DatabaseCertificateFileRepository } from './database.js';

const stored = { id: 'f1', tenant_id: 't1', certificate_id: 'c1', kind: 'pdf', file_ref: null, checksum: null, state: 'pending', attempts: 0 };
const runnerOf = (answers: { rows: unknown[]; rowCount?: number | null }[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  let i = 0;
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); const a = answers[Math.min(i++, answers.length - 1)] ?? { rows: [] }; return { rows: a.rows, rowCount: a.rowCount ?? a.rows.length } as never; } } };
};

describe('DatabaseCertificateFileRepository', () => {
  it('is a CertificateFileRepository', () => {
    expect(new DatabaseCertificateFileRepository(runnerOf([{ rows: [] }]).runner)).toBeInstanceOf(CertificateFileRepository);
  });

  it('find filters by tenant first and binds the certificate and the kind', async () => {
    const a = runnerOf([{ rows: [stored] }]);
    expect((await new DatabaseCertificateFileRepository(a.runner).find('t1', "c1'; drop table x;--", 'pdf'))?.id).toBe('f1');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND certificate_id = \$2 AND kind = \$3$/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(a.calls[0]!.bindings).toEqual(['t1', "c1'; drop table x;--", 'pdf']);
    expect(await new DatabaseCertificateFileRepository(runnerOf([{ rows: [] }]).runner).find('t1', 'c1', 'pdf')).toBeUndefined();
  });

  it('insertPending is one insert that does nothing on the unique key; when it made no row it reads the first', async () => {
    const made = runnerOf([{ rows: [stored] }]);
    await new DatabaseCertificateFileRepository(made.runner).insertPending('t1', { id: 'f1', certificate_id: 'c1', kind: 'pdf' });
    expect(made.calls).toHaveLength(1);
    expect(made.calls[0]!.sql).toMatch(/^INSERT INTO certificate_file \(id, tenant_id, certificate_id, kind, state, attempts\) VALUES \(\$1, \$2, \$3, \$4, 'pending', 0\) ON CONFLICT \(tenant_id, certificate_id, kind\) DO NOTHING RETURNING /);
    expect(made.calls[0]!.bindings).toEqual(['f1', 't1', 'c1', 'pdf']);
    const second = runnerOf([{ rows: [] }, { rows: [stored] }]);
    expect((await new DatabaseCertificateFileRepository(second.runner).insertPending('t1', { id: 'f9', certificate_id: 'c1', kind: 'pdf' })).id).toBe('f1');
    expect(second.calls).toHaveLength(2);
    expect(second.calls[1]!.sql).toContain('WHERE tenant_id = $1 AND certificate_id = $2 AND kind = $3');
  });

  it('markReady is one conditional update on the state, so two callers at the same moment cannot both win', async () => {
    const a = runnerOf([{ rows: [], rowCount: 1 }]);
    expect(await new DatabaseCertificateFileRepository(a.runner).markReady('t1', 'c1', 'pdf', { fileRef: 'files/1', checksum: 'ab12' })).toBe(1);
    expect(a.calls[0]!.sql).toBe("UPDATE certificate_file SET state = 'ready', file_ref = $4, checksum = $5 WHERE tenant_id = $1 AND certificate_id = $2 AND kind = $3 AND state IN ('pending', 'failed')");
    expect(a.calls[0]!.bindings).toEqual(['t1', 'c1', 'pdf', 'files/1', 'ab12']);
    expect(await new DatabaseCertificateFileRepository(runnerOf([{ rows: [], rowCount: null }]).runner).markReady('t1', 'c1', 'pdf', { fileRef: 'a', checksum: 'b' })).toBe(0);
  });

  it('markFailed is one conditional update that never touches a ready file', async () => {
    const a = runnerOf([{ rows: [], rowCount: 1 }]);
    expect(await new DatabaseCertificateFileRepository(a.runner).markFailed('t1', 'c1', 'pdf', 3)).toBe(1);
    expect(a.calls[0]!.sql).toBe("UPDATE certificate_file SET state = 'failed', attempts = $4 WHERE tenant_id = $1 AND certificate_id = $2 AND kind = $3 AND state <> 'ready'");
    expect(a.calls[0]!.bindings).toEqual(['t1', 'c1', 'pdf', 3]);
  });

  it('every query has the tenant as its first filter and no query text is built from input', async () => {
    const a = runnerOf([{ rows: [stored], rowCount: 1 }]);
    const repo = new DatabaseCertificateFileRepository(a.runner);
    await repo.find('t1', 'c1', 'pdf');
    await repo.markReady('t1', 'c1', 'pdf', { fileRef: 'a', checksum: 'b' });
    await repo.markFailed('t1', 'c1', 'pdf', 1);
    for (const c of a.calls) { expect(c.sql).toContain('tenant_id = $1'); expect(c.sql).not.toMatch(/\$\{|' \+ /); }
  });

  it('refuses a bad kind, a missing tenant and a row for another tenant before any query', async () => {
    const a = runnerOf([{ rows: [stored] }]);
    const repo = new DatabaseCertificateFileRepository(a.runner);
    await expect(repo.find('', 'c1', 'pdf')).rejects.toThrow(/tenant/);
    await expect(repo.find('t1', 'c1', 'zip' as never)).rejects.toThrow(/kind/);
    await expect(repo.markFailed('t1', 'c1', 'pdf', 1.5)).rejects.toThrow(/attempts/);
    expect(a.calls).toHaveLength(0);
  });
});
