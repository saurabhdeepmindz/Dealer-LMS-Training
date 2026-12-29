/**
 * @file    202612271129_create_certificate_file.spec.ts
 * @module  Migrations
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: creates the certificate file table (up) and removes it again (down); it is tenant-owned with a row-level policy; one file for each certificate and kind (so a
 * second render makes no second file), and a ready file must carry its reference and checksum. Tested as SQL text with a recording runner (no database here).
 */
import { describe, expect, it } from 'vitest';
import { CreateCertificateFileMigration } from './202612271129_create_certificate_file.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};
const createOf = (ran: string[]): string => ran.find((s) => s.startsWith('CREATE TABLE certificate_file ')) ?? '';

describe('CreateCertificateFileMigration.up', () => {
  it('creates the table with a tenant_id that is not null and the certificate it belongs to', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateFileMigration().up(runner);
    const sql = createOf(ran);
    expect(sql).toContain('tenant_id uuid NOT NULL');
    expect(sql).toContain('certificate_id uuid NOT NULL');
    expect(sql).toContain('FOREIGN KEY (tenant_id, certificate_id) REFERENCES certificate (tenant_id, id)');
  });

  it('holds the kind, the stored reference, the checksum, the state and the attempts', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateFileMigration().up(runner);
    const sql = createOf(ran);
    expect(sql).toContain("CHECK (kind IN ('pdf', 'share_image'))");
    expect(sql).toContain("CHECK (state IN ('pending', 'ready', 'failed'))");
    expect(sql).toContain('file_ref text,');
    expect(sql).toContain('checksum text,');
    expect(sql).toContain('attempts integer NOT NULL DEFAULT 0 CHECK (attempts >= 0)');
    expect(sql).toContain("CHECK (state <> 'ready' OR (file_ref IS NOT NULL AND checksum IS NOT NULL))");
  });

  it('allows one file for each certificate and kind (a second render makes no second file)', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateFileMigration().up(runner);
    expect(ran).toContain('CREATE UNIQUE INDEX certificate_file_one_per_kind ON certificate_file (tenant_id, certificate_id, kind)');
  });

  it('adds the tenant row-level policy AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateFileMigration().up(runner);
    const create = ran.findIndex((s) => s.startsWith('CREATE TABLE certificate_file '));
    const rls = ran.findIndex((s) => s.includes('ENABLE ROW LEVEL SECURITY') && s.includes('"certificate_file"'));
    expect(rls).toBeGreaterThan(create);
    expect(ran.findIndex((s) => s.includes('CREATE POLICY "certificate_file_tenant_isolation"'))).toBeGreaterThan(rls);
  });
});

describe('CreateCertificateFileMigration.down', () => {
  it('removes the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateFileMigration().down(runner);
    const policy = ran.findIndex((s) => s.includes('DROP POLICY IF EXISTS "certificate_file_tenant_isolation"'));
    expect(policy).toBeGreaterThan(-1);
    expect(ran[ran.length - 1]).toBe('DROP TABLE IF EXISTS certificate_file');
    expect(policy).toBeLessThan(ran.length - 1);
  });
});
