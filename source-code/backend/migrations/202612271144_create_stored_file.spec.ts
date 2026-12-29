/**
 * @file    202612271144_create_stored_file.spec.ts
 * @module  Migrations
 * @story   US-PLT01-004
 * @subtask ST-PLT01-004-BE-10
 * @tc      TC-PLT01-004-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the table that holds the reference of a stored file (never the bytes) with the tenant row-level policy, and a
 * down step that undoes it in the reverse order. The statements are recorded and read; no database runs here.
 */
import { describe, expect, it } from 'vitest';
import { CreateStoredFileMigration } from './202612271144_create_stored_file.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};

describe('CreateStoredFileMigration', () => {
  it('creates the table with the columns of the LLD: the reference and the checksum, no column for the bytes', async () => {
    const { ran, runner } = recorder();
    await new CreateStoredFileMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE stored_file')) ?? '';
    for (const col of ['id ', 'tenant_id ', 'storage_key ', 'kind ', 'size ', 'checksum ', 'created_at ']) expect(create).toContain(col);
    expect(create).not.toMatch(/bytea|\bbytes\b|content|blob/i);
    expect(create).toMatch(/checksum char\(64\) NOT NULL/);
    expect(create).toMatch(/tenant_id uuid NOT NULL/);
  });

  it('keeps the storage key unique and checks that the size is positive', async () => {
    const { ran, runner } = recorder();
    await new CreateStoredFileMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE stored_file')) ?? '';
    expect(create).toMatch(/storage_key varchar\(\d+\) NOT NULL UNIQUE/);
    expect(create).toMatch(/CHECK \(size > 0\)/);
  });

  it('adds the tenant row-level policy after the table exists', async () => {
    const { ran, runner } = recorder();
    await new CreateStoredFileMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TABLE'));
    expect(at('CREATE POLICY "stored_file_tenant_isolation"')).toBeGreaterThan(at('ENABLE ROW LEVEL SECURITY'));
  });

  it('down undoes up in the reverse order: the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateStoredFileMigration().down(runner);
    expect(ran[0]).toContain('DROP POLICY IF EXISTS');
    expect(ran.at(-1)).toBe('DROP TABLE IF EXISTS stored_file');
  });
});
