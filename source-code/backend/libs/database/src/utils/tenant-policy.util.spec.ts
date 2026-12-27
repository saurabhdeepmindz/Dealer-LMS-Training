/**
 * @file    tenant-policy.util.spec.ts
 * @module  Database
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-12
 * @tc      TC-PLT01-001-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every tenant-owned table gets a row-level policy so one tenant never sees another tenant's rows,
 * even for a query that forgot the tenant condition.
 */
import { describe, expect, it } from 'vitest';
import { TenantPolicyBuilder } from './tenant-policy.util.js';

describe('TenantPolicyBuilder.statements', () => {
  it('turns row-level security on and forces it for the table owner too', () => {
    const sql = TenantPolicyBuilder.statements('course').join('\n');
    expect(sql).toContain('ALTER TABLE "course" ENABLE ROW LEVEL SECURITY');
    expect(sql).toContain('ALTER TABLE "course" FORCE ROW LEVEL SECURITY');
  });

  it('creates one policy that checks the tenant for reading and for writing (USING and WITH CHECK)', () => {
    const sql = TenantPolicyBuilder.statements('course').join('\n');
    expect(sql).toMatch(/CREATE POLICY "course_tenant_isolation" ON "course"/);
    expect(sql).toMatch(/USING \(tenant_id::text = current_setting\('app\.tenant_id', true\)\)/);
    expect(sql).toMatch(/WITH CHECK \(tenant_id::text = current_setting\('app\.tenant_id', true\)\)/);
  });

  it('adds the unit check only for a table that has a unit column (empty unit means tenant-wide)', () => {
    const plain = TenantPolicyBuilder.statements('course').join('\n');
    expect(plain).not.toContain('unit_id');
    const withUnit = TenantPolicyBuilder.statements('lesson', { hasUnit: true }).join('\n');
    expect(withUnit).toMatch(/current_setting\('app\.unit_id', true\) = ''/);
    expect(withUnit).toMatch(/unit_id::text = current_setting\('app\.unit_id', true\)/);
  });

  it('refuses a table name that is not plain lower-case letters, digits and underscores (no SQL can be put in it)', () => {
    for (const bad of ['', 'Course', 'a b', 'a;drop table x', '"x"', 'x-y', '1x', undefined as unknown as string]) {
      expect(() => TenantPolicyBuilder.statements(bad)).toThrow();
    }
  });

  it('fails closed: a session with no tenant setting sees no rows (the setting is NULL so the test is not true)', () => {
    const sql = TenantPolicyBuilder.statements('course').join('\n');
    expect(sql).not.toMatch(/OR\s+current_setting\('app\.tenant_id', true\) IS NULL/i);
  });
});

describe('TenantPolicyBuilder.apply and remove', () => {
  it('runs every statement, in order, on the runner it is given', async () => {
    const ran: string[] = [];
    await TenantPolicyBuilder.apply({ raw: async (sql: string) => { ran.push(sql); } }, 'course');
    expect(ran).toEqual(TenantPolicyBuilder.statements('course'));
  });

  it('remove drops the policy and turns the protection off, for the down step of a migration', async () => {
    const ran: string[] = [];
    await TenantPolicyBuilder.remove({ raw: async (sql: string) => { ran.push(sql); } }, 'course');
    expect(ran.join('\n')).toContain('DROP POLICY IF EXISTS "course_tenant_isolation" ON "course"');
    expect(ran.join('\n')).toContain('DISABLE ROW LEVEL SECURITY');
  });

  it('does not hide a database failure', async () => {
    await expect(TenantPolicyBuilder.apply({ raw: async () => { throw new Error('db down'); } }, 'course')).rejects.toThrow('db down');
  });
});
