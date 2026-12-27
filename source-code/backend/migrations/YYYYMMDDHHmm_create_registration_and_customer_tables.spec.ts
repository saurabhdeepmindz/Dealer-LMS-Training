/**
 * @file    YYYYMMDDHHmm_create_registration_and_customer_tables.spec.ts
 * @module  Migrations
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-14
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: Creates the registration table and the customer table (up) and removes them again (down); both are tenant-owned with a row-level policy. Tested as SQL text with a recording runner (no database here).
 */
import { describe, expect, it } from 'vitest';
import { CreateRegistrationAndCustomerTablesMigration } from './YYYYMMDDHHmm_create_registration_and_customer_tables.js';

const TABLES = ['registration', 'customer'];
const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};
const createOf = (ran: string[], table: string): string => ran.find((s) => s.startsWith(`CREATE TABLE ${table} `)) ?? '';

describe('CreateRegistrationAndCustomerTablesMigration.up', () => {
  it('creates every table', async () => {
    const { ran, runner } = recorder();
    await new CreateRegistrationAndCustomerTablesMigration().up(runner);
    for (const t of TABLES) expect(createOf(ran, t)).not.toBe('');
  });

  it('every table has a tenant_id column that is not null, and times are timestamptz', async () => {
    const { ran, runner } = recorder();
    await new CreateRegistrationAndCustomerTablesMigration().up(runner);
    for (const t of TABLES) expect(createOf(ran, t)).toContain('tenant_id uuid NOT NULL');
    expect(ran.join('\n')).not.toMatch(/\btimestamp\b(?! ?with)|\bdate\b/);
  });

  it('adds the tenant row-level policy to each table AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateRegistrationAndCustomerTablesMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    for (const t of TABLES) {
      const rls = ran.findIndex((s) => s.includes('ENABLE ROW LEVEL SECURITY') && s.includes(t));
      expect(rls).toBeGreaterThan(at(`CREATE TABLE ${t} `));
      expect(at(`CREATE POLICY "${t}_tenant_isolation"`)).toBeGreaterThan(rls);
    }
  });

  it('registration keeps the handle hash, the dealer, the device kind, the language, the encrypted name and number, the keyed hash, the customer (empty until verified) and the status', async () => {
    const { ran, runner } = recorder();
    await new CreateRegistrationAndCustomerTablesMigration().up(runner);
    const sql = createOf(ran, 'registration');
    for (const col of ['handle_hash text NOT NULL', 'dealer_id uuid NOT NULL', 'name_encrypted text NOT NULL', 'mobile_encrypted text NOT NULL', 'mobile_hash text NOT NULL', 'customer_id uuid,', 'created_at timestamptz NOT NULL']) expect(sql).toContain(col);
    expect(sql).toContain("CHECK (device_kind IN ('kiosk', 'phone'))");
    expect(sql).toContain("CHECK (status IN ('new', 'code-requested', 'used'))");
    expect(ran.join('\n')).toContain("CREATE UNIQUE INDEX registration_open_mobile ON registration (tenant_id, mobile_hash) WHERE status <> 'used'");
  });

  it('customer is one row per tenant and mobile_hash and per Customer ID, and holds no plain name or number', async () => {
    const { ran, runner } = recorder();
    await new CreateRegistrationAndCustomerTablesMigration().up(runner);
    const sql = createOf(ran, 'customer');
    expect(sql).toContain('UNIQUE (tenant_id, mobile_hash)');
    expect(sql).toContain('UNIQUE (tenant_id, customer_code)');
    for (const col of ['customer_code text NOT NULL', 'name_encrypted text NOT NULL', 'mobile_encrypted text NOT NULL', 'language text NOT NULL']) expect(sql).toContain(col);
    expect(ran.join('\n')).not.toMatch(/\bname text|\bmobile text|aadhaar|child|face|voice/i);
  });
});

describe('CreateRegistrationAndCustomerTablesMigration.down', () => {
  it('undoes up in the reverse order: for each table the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateRegistrationAndCustomerTablesMigration().down(runner);
    for (const t of TABLES) {
      const drop = ran.findIndex((s) => s === `DROP TABLE IF EXISTS ${t}`);
      const policy = ran.findIndex((s) => s.includes('DROP POLICY IF EXISTS') && s.includes(`"${t}_tenant_isolation"`));
      expect(drop).toBeGreaterThan(-1);
      expect(policy).toBeGreaterThan(-1);
      expect(policy).toBeLessThan(drop);
    }
    expect(ran[ran.length - 1]).toBe(`DROP TABLE IF EXISTS ${TABLES[0]}`);
  });
});
