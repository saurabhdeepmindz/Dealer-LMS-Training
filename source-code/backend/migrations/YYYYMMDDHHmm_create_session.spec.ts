/**
 * @file    YYYYMMDDHHmm_create_session.spec.ts
 * @module  Migrations
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-12
 * @tc      TC-PLT01-010-S01, TC-PLT01-010-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the session table has one row per refresh value (unique hash), only three statuses, a family column, and is
 * private to its tenant. Checked as text; no database is run.
 */
import { describe, expect, it } from 'vitest';
import { CreateSessionMigration } from './YYYYMMDDHHmm_create_session.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};

describe('CreateSessionMigration.up', () => {
  it('creates the table with the columns of the LLD', async () => {
    const { ran, runner } = recorder();
    await new CreateSessionMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE session')) ?? '';
    for (const col of ['id ', 'tenant_id ', 'owner_id ', 'family_id ', 'refresh_hash ', 'status ', 'issued_at ', 'last_seen_at ', 'absolute_expires_at ', 'ended_reason ']) expect(create).toContain(col);
    expect(create).toMatch(/tenant_id uuid NOT NULL/);
    expect(create).toMatch(/family_id uuid NOT NULL/);
  });

  it('allows only the three statuses and keeps the refresh value as a 64-character hash, unique (one row per refresh value)', async () => {
    const { ran, runner } = recorder();
    await new CreateSessionMigration().up(runner);
    const all = ran.join('\n');
    expect(all).toMatch(/CHECK \(status IN \('active', 'used', 'revoked'\)\)/);
    expect(all).toMatch(/refresh_hash char\(64\) NOT NULL UNIQUE/);
  });

  it('requires a reason for a revoked row', async () => {
    const { ran, runner } = recorder();
    await new CreateSessionMigration().up(runner);
    expect(ran.join('\n')).toMatch(/CHECK \(status <> 'revoked' OR ended_reason IS NOT NULL\)/);
  });

  it('has indexes for the owner list, the family and the expiry job', async () => {
    const { ran, runner } = recorder();
    await new CreateSessionMigration().up(runner);
    const all = ran.join('\n');
    expect(all).toMatch(/CREATE INDEX session_owner_active ON session \(tenant_id, owner_id, status\)/);
    expect(all).toMatch(/CREATE INDEX session_family ON session \(tenant_id, family_id\)/);
    expect(all).toMatch(/CREATE INDEX session_expiry ON session \(tenant_id, status, last_seen_at\)/);
  });

  it('adds the tenant row-level policy AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateSessionMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TABLE'));
    expect(at('CREATE POLICY "session_tenant_isolation"')).toBeGreaterThan(at('ENABLE ROW LEVEL SECURITY'));
  });

  it('sets the times in the database as timestamptz (no local date)', async () => {
    const { ran, runner } = recorder();
    await new CreateSessionMigration().up(runner);
    const all = ran.join('\n');
    expect(all).toMatch(/issued_at timestamptz NOT NULL/);
    expect(all).toMatch(/last_seen_at timestamptz NOT NULL/);
    expect(all).toMatch(/absolute_expires_at timestamptz NOT NULL/);
  });
});

describe('CreateSessionMigration.down', () => {
  it('undoes up in the reverse order: the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateSessionMigration().down(runner);
    expect(ran[0]).toContain('DROP POLICY IF EXISTS');
    expect(ran[ran.length - 1]).toBe('DROP TABLE IF EXISTS session');
  });
});
