/**
 * @file    YYYYMMDDHHmm_create_staff_sign_in_tables.spec.ts
 * @module  Migrations
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-13
 * @tc      TC-PLT01-009-S01, TC-PLT01-009-S02, TC-PLT01-009-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the four tables of staff sign-in strength (failed counts, password history, reset links, second step) have the
 * columns the repositories use, keep hashes and references only, and carry the tenant row-level policy after they exist.
 */
import { describe, expect, it } from 'vitest';
import { CreateStaffSignInTablesMigration } from './YYYYMMDDHHmm_create_staff_sign_in_tables.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};
const createOf = (ran: string[], table: string): string => ran.find((s) => s.startsWith(`CREATE TABLE ${table} `)) ?? '';

describe('CreateStaffSignInTablesMigration.up', () => {
  it('creates the four tables', async () => {
    const { ran, runner } = recorder();
    await new CreateStaffSignInTablesMigration().up(runner);
    for (const t of ['sign_in_attempt_state', 'password_history', 'reset_link', 'second_step_secret']) expect(createOf(ran, t)).not.toBe('');
  });

  it('sign_in_attempt_state holds the count, the last failure and the lock time, one row per tenant and account', async () => {
    const { ran, runner } = recorder();
    await new CreateStaffSignInTablesMigration().up(runner);
    const sql = createOf(ran, 'sign_in_attempt_state');
    for (const col of ['tenant_id uuid NOT NULL', 'account_id uuid NOT NULL', 'failed_count integer NOT NULL', 'last_failed_at timestamptz', 'locked_until timestamptz']) expect(sql).toContain(col);
    expect(sql).toMatch(/CHECK \(failed_count >= 0\)/);
    expect(sql).toMatch(/PRIMARY KEY \(tenant_id, account_id\)/);
  });

  it('password_history keeps a hash column (no plain password column) and an index for the newest-first read', async () => {
    const { ran, runner } = recorder();
    await new CreateStaffSignInTablesMigration().up(runner);
    const sql = createOf(ran, 'password_history');
    expect(sql).toContain('password_hash text NOT NULL');
    expect(sql).not.toMatch(/\bpassword text\b|\bpassword varchar/);
    expect(ran.join('\n')).toMatch(/CREATE INDEX password_history_account ON password_history \(tenant_id, account_id, created_at DESC\)/);
  });

  it('reset_link keeps the 64-character hash of the value, unique, with an expiry and a used time', async () => {
    const { ran, runner } = recorder();
    await new CreateStaffSignInTablesMigration().up(runner);
    const sql = createOf(ran, 'reset_link');
    expect(sql).toContain('token_hash char(64) NOT NULL UNIQUE');
    expect(sql).toContain('expires_at timestamptz NOT NULL');
    expect(sql).toContain('used_at timestamptz');
    expect(sql).toContain('created_at timestamptz NOT NULL');
    expect(ran.join('\n')).toMatch(/CREATE INDEX reset_link_account ON reset_link \(tenant_id, account_id\)/);
  });

  it('second_step_secret holds a reference to the secret, not the secret, one row per tenant and account', async () => {
    const { ran, runner } = recorder();
    await new CreateStaffSignInTablesMigration().up(runner);
    const sql = createOf(ran, 'second_step_secret');
    expect(sql).toContain('secret_ref text NOT NULL');
    expect(sql).toContain('enrolled_at timestamptz NOT NULL');
    expect(sql).toMatch(/PRIMARY KEY \(tenant_id, account_id\)/);
    expect(sql).not.toMatch(/\bsecret text\b|\bsecret bytea\b/);
  });

  it('adds the tenant row-level policy to each table AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateStaffSignInTablesMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    for (const t of ['sign_in_attempt_state', 'password_history', 'reset_link', 'second_step_secret']) {
      expect(ran.findIndex((s) => s.includes('ENABLE ROW LEVEL SECURITY') && s.includes(t))).toBeGreaterThan(at(`CREATE TABLE ${t} `));
      expect(at(`CREATE POLICY "${t}_tenant_isolation"`)).toBeGreaterThan(ran.findIndex((s) => s.includes('ENABLE ROW LEVEL SECURITY') && s.includes(t)));
    }
  });

  it('sets every time in the database as timestamptz (no local date)', async () => {
    const { ran, runner } = recorder();
    await new CreateStaffSignInTablesMigration().up(runner);
    expect(ran.join('\n')).not.toMatch(/\btimestamp\b(?! ?with)|\bdate\b/);
  });
});

describe('CreateStaffSignInTablesMigration.down', () => {
  it('undoes up in the reverse order: for each table the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateStaffSignInTablesMigration().down(runner);
    for (const t of ['sign_in_attempt_state', 'password_history', 'reset_link', 'second_step_secret']) {
      const drop = ran.findIndex((s) => s === `DROP TABLE IF EXISTS ${t}`);
      const policy = ran.findIndex((s) => s.includes('DROP POLICY IF EXISTS') && s.includes(`"${t}_tenant_isolation"`));
      expect(drop).toBeGreaterThan(-1);
      expect(policy).toBeGreaterThan(-1);
      expect(policy).toBeLessThan(drop);
    }
    expect(ran[ran.length - 1]).toBe('DROP TABLE IF EXISTS sign_in_attempt_state');
  });
});
