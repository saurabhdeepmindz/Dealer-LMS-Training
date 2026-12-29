/**
 * @file    202612271132_create_credential.spec.ts
 * @module  Migrations
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-09
 * @tc      TC-PLT01-008-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the credential table has room for a hash only, and is private to its tenant. Checked as text; no database is run.
 */
import { describe, expect, it } from 'vitest';
import { CreateCredentialMigration } from './202612271132_create_credential.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};

describe('CreateCredentialMigration.up', () => {
  it('creates the table with the columns of the LLD and no column for an original value', async () => {
    const { ran, runner } = recorder();
    await new CreateCredentialMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE credential')) ?? '';
    for (const col of ['id ', 'tenant_id ', 'owner_id ', 'kind ', 'hash ', 'algorithm ', 'created_at ']) expect(create).toContain(col);
    expect(create.replace(/CHECK \([^)]*\)/g, '')).not.toMatch(/\b(password|secret|plain|original)\b/i);
    expect(create).toMatch(/tenant_id uuid NOT NULL/);
  });

  it('allows only the two kinds and the two hash algorithms', async () => {
    const { ran, runner } = recorder();
    await new CreateCredentialMigration().up(runner);
    const all = ran.join('\n');
    expect(all).toMatch(/CHECK \(kind IN \('password', 'token'\)\)/);
    expect(all).toMatch(/CHECK \(algorithm IN \('argon2id', 'hmac-sha256'\)\)/);
  });

  it('has an index to find the newest credential of an owner', async () => {
    const { ran, runner } = recorder();
    await new CreateCredentialMigration().up(runner);
    expect(ran.join('\n')).toMatch(/CREATE INDEX credential_owner ON credential \(tenant_id, owner_id, kind, created_at\)/);
  });

  it('adds the tenant row-level policy AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateCredentialMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TABLE'));
    expect(at('CREATE POLICY "credential_tenant_isolation"')).toBeGreaterThan(at('ENABLE ROW LEVEL SECURITY'));
  });

  it('sets the time in the database (now())', async () => {
    const { ran, runner } = recorder();
    await new CreateCredentialMigration().up(runner);
    expect(ran.join('\n')).toMatch(/created_at timestamptz NOT NULL DEFAULT now\(\)/);
  });
});

describe('CreateCredentialMigration.down', () => {
  it('undoes up in the reverse order: the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateCredentialMigration().down(runner);
    expect(ran[0]).toContain('DROP POLICY IF EXISTS');
    expect(ran[ran.length - 1]).toBe('DROP TABLE IF EXISTS credential');
  });
});
