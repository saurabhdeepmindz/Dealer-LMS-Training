/**
 * @file    YYYYMMDDHHmm_create_certificate_serial_counter.spec.ts
 * @module  Migrations
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-03
 * @tc      TC-CUS07-001-S01 (the table part)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: creates the serial counter table (up) and removes it again (down): one row for each tenant and year (the primary key), tenant-owned with a row-level policy,
 * so that two certificates made at the same moment cannot be given the same number. Tested as SQL text with a recording runner (no database here).
 */
import { describe, expect, it } from 'vitest';
import { CreateSerialCounterMigration } from './YYYYMMDDHHmm_create_certificate_serial_counter.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};
const createOf = (ran: string[]): string => ran.find((s) => s.startsWith('CREATE TABLE certificate_serial_counter ')) ?? '';

describe('CreateSerialCounterMigration.up', () => {
  it('TC-CUS07-001-S01 creates the table with one row for each tenant and year (the primary key) and a last value that is never negative', async () => {
    const { ran, runner } = recorder();
    await new CreateSerialCounterMigration().up(runner);
    const sql = createOf(ran);
    expect(sql).toContain('tenant_id uuid NOT NULL');
    expect(sql).toContain('year integer NOT NULL');
    expect(sql).toContain('last_value integer NOT NULL DEFAULT 0 CHECK (last_value >= 0)');
    expect(sql).toContain('PRIMARY KEY (tenant_id, year)');
  });

  it('adds the tenant row-level policy AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateSerialCounterMigration().up(runner);
    const create = ran.findIndex((s) => s.startsWith('CREATE TABLE certificate_serial_counter '));
    const rls = ran.findIndex((s) => s.includes('ENABLE ROW LEVEL SECURITY') && s.includes('"certificate_serial_counter"'));
    expect(rls).toBeGreaterThan(create);
    expect(ran.findIndex((s) => s.includes('CREATE POLICY "certificate_serial_counter_tenant_isolation"'))).toBeGreaterThan(rls);
  });
});

describe('CreateSerialCounterMigration.down', () => {
  it('removes the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateSerialCounterMigration().down(runner);
    const policy = ran.findIndex((s) => s.includes('DROP POLICY IF EXISTS "certificate_serial_counter_tenant_isolation"'));
    expect(policy).toBeGreaterThan(-1);
    expect(ran[ran.length - 1]).toBe('DROP TABLE IF EXISTS certificate_serial_counter');
    expect(policy).toBeLessThan(ran.length - 1);
  });
});
