/**
 * @file    202612271127_create_audit_entry.spec.ts
 * @module  Migrations
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-10
 * @tc      TC-PLT01-012-S01, TC-PLT01-012-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the audit table can only grow (a trigger refuses update, delete and truncate), cannot fork its chain, and is
 * private to its tenant. Checked as text; no database is run.
 */
import { describe, expect, it } from 'vitest';
import { CreateAuditEntryMigration } from './202612271127_create_audit_entry.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};

describe('CreateAuditEntryMigration.up', () => {
  it('creates the table with the columns of the LLD', async () => {
    const { ran, runner } = recorder();
    await new CreateAuditEntryMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE audit_entry')) ?? '';
    for (const col of ['id ', 'tenant_id ', 'unit_id ', 'kind ', 'actor_id ', 'what ', 'result ', 'occurred_at ', 'prev_hash ', 'hash ']) expect(create).toContain(col);
    expect(create).toMatch(/tenant_id uuid NOT NULL/);
    expect(create).toMatch(/occurred_at timestamptz NOT NULL/);
  });

  it('limits kind and result to the lists of the story, and both hashes to 64 characters', async () => {
    const { ran, runner } = recorder();
    await new CreateAuditEntryMigration().up(runner);
    const all = ran.join('\n');
    expect(all).toMatch(/CHECK \(kind IN \('action', 'refusal', 'sign-in', 'session-end', 'privilege'\)\)/);
    expect(all).toMatch(/CHECK \(result IN \('applied', 'refused', 'success', 'failure'\)\)/);
    expect(all).toMatch(/prev_hash char\(64\) NOT NULL/);
    expect(all).toMatch(/hash char\(64\) NOT NULL/);
  });

  it('cannot fork the chain: one entry per tenant for each previous hash', async () => {
    const { ran, runner } = recorder();
    await new CreateAuditEntryMigration().up(runner);
    expect(ran.join('\n')).toMatch(/UNIQUE \(tenant_id, prev_hash\)/);
  });

  it('is append only: a trigger refuses update, delete and truncate', async () => {
    const { ran, runner } = recorder();
    await new CreateAuditEntryMigration().up(runner);
    const all = ran.join('\n');
    expect(all).toMatch(/CREATE FUNCTION audit_entry_append_only\(\)/);
    expect(all).toMatch(/RAISE EXCEPTION 'audit_entry is append only'/);
    expect(all).toMatch(/CREATE TRIGGER audit_entry_no_change BEFORE UPDATE OR DELETE ON audit_entry FOR EACH ROW EXECUTE FUNCTION audit_entry_append_only\(\)/);
    expect(all).toMatch(/CREATE TRIGGER audit_entry_no_truncate BEFORE TRUNCATE ON audit_entry FOR EACH STATEMENT EXECUTE FUNCTION audit_entry_append_only\(\)/);
  });

  it('has an index for the chain read in time order', async () => {
    const { ran, runner } = recorder();
    await new CreateAuditEntryMigration().up(runner);
    expect(ran.join('\n')).toMatch(/CREATE INDEX audit_entry_chain ON audit_entry \(tenant_id, occurred_at, id\)/);
  });

  it('adds the tenant row-level policy AFTER the table and the triggers exist (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateAuditEntryMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TABLE'));
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TRIGGER audit_entry_no_change'));
    expect(at('CREATE POLICY "audit_entry_tenant_isolation"')).toBeGreaterThan(at('ENABLE ROW LEVEL SECURITY'));
  });
});

describe('CreateAuditEntryMigration.down', () => {
  it('undoes up in the reverse order: the policy, the triggers, the function, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateAuditEntryMigration().down(runner);
    expect(ran[0]).toContain('DROP POLICY IF EXISTS');
    expect(ran.slice(-4)).toEqual([
      'DROP TRIGGER IF EXISTS audit_entry_no_truncate ON audit_entry',
      'DROP TRIGGER IF EXISTS audit_entry_no_change ON audit_entry',
      'DROP FUNCTION IF EXISTS audit_entry_append_only()',
      'DROP TABLE IF EXISTS audit_entry',
    ]);
  });
});
