/**
 * @file    YYYYMMDDHHmm_create_certificate.spec.ts
 * @module  Migrations
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-01
 * @tc      supporting unit test (the J, P and S cases of the story are real in the issue service, Task 21)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: creates the certificate table (up) and removes it again (down); it is tenant-owned with a row-level policy; one certificate for each customer of a tenant,
 * one serial number for each tenant, and the serial number and the signed code can never be changed. Tested as SQL text with a recording runner (no database here).
 */
import { describe, expect, it } from 'vitest';
import { CreateCertificateMigration } from './YYYYMMDDHHmm_create_certificate.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};
const createOf = (ran: string[]): string => ran.find((s) => s.startsWith('CREATE TABLE certificate ')) ?? '';

describe('CreateCertificateMigration.up', () => {
  it('creates the certificate table with a tenant_id that is not null and timestamptz times', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateMigration().up(runner);
    const sql = createOf(ran);
    expect(sql).toContain('tenant_id uuid NOT NULL');
    expect(sql).toContain('issued_on timestamptz NOT NULL');
    expect(ran.join('\n')).not.toMatch(/\btimestamp\b(?! ?with)/);
  });

  it('holds the columns of the record and no mobile number', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateMigration().up(runner);
    const sql = createOf(ran);
    for (const col of ['id uuid PRIMARY KEY', 'customer_id uuid NOT NULL', 'attempt_id uuid NOT NULL', 'serial text NOT NULL', 'signed_code text NOT NULL', 'holder_name text NOT NULL', 'dealer_name text,', 'certificate_name text NOT NULL', 'issuer text NOT NULL', 'design_ref text NOT NULL', 'language text NOT NULL']) expect(sql).toContain(col);
    expect(sql).toContain("CHECK (status IN ('issued', 'revoked'))");
    expect(sql).not.toMatch(/mobile|phone|msisdn/i);
  });

  it('allows one certificate for each customer of a tenant and one serial number for each tenant (unique indexes)', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateMigration().up(runner);
    expect(ran).toContain('CREATE UNIQUE INDEX certificate_one_per_customer ON certificate (tenant_id, customer_id)');
    expect(ran).toContain('CREATE UNIQUE INDEX certificate_serial_unique ON certificate (tenant_id, serial)');
  });

  it('makes the serial number and the signed code impossible to change: a trigger refuses an update of either', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateMigration().up(runner);
    const all = ran.join('\n');
    expect(all).toContain('CREATE OR REPLACE FUNCTION certificate_freeze()');
    expect(all).toContain('NEW.serial IS DISTINCT FROM OLD.serial OR NEW.signed_code IS DISTINCT FROM OLD.signed_code');
    expect(all).toContain('CREATE TRIGGER certificate_freeze_serial BEFORE UPDATE ON certificate');
  });

  it('adds the tenant row-level policy AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateMigration().up(runner);
    const create = ran.findIndex((s) => s.startsWith('CREATE TABLE certificate '));
    const rls = ran.findIndex((s) => s.includes('ENABLE ROW LEVEL SECURITY') && s.includes('"certificate"'));
    expect(rls).toBeGreaterThan(create);
    expect(ran.findIndex((s) => s.includes('CREATE POLICY "certificate_tenant_isolation"'))).toBeGreaterThan(rls);
  });
});

describe('CreateCertificateMigration.down', () => {
  it('undoes up in the reverse order: the trigger and its function, the policy, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateCertificateMigration().down(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('DROP TRIGGER IF EXISTS certificate_freeze_serial')).toBeGreaterThan(-1);
    expect(at('DROP FUNCTION IF EXISTS certificate_freeze')).toBeGreaterThan(at('DROP TRIGGER'));
    expect(at('DROP POLICY IF EXISTS "certificate_tenant_isolation"')).toBeGreaterThan(-1);
    expect(ran[ran.length - 1]).toBe('DROP TABLE IF EXISTS certificate');
    expect(at('DROP POLICY')).toBeLessThan(ran.length - 1);
  });
});
