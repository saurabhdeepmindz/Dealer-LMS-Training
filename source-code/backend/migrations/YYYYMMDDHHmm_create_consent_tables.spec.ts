/**
 * @file    YYYYMMDDHHmm_create_consent_tables.spec.ts
 * @module  Migrations
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-14
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: Creates the consent notice table and the consent record table (up) and removes them again (down); both are tenant-owned with a row-level policy. Tested as SQL text with a recording runner (no database here).
 */
import { describe, expect, it } from 'vitest';
import { CreateConsentTablesMigration } from './YYYYMMDDHHmm_create_consent_tables.js';

const TABLES = ['consent_notice', 'consent_record'];
const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};
const createOf = (ran: string[], table: string): string => ran.find((s) => s.startsWith(`CREATE TABLE ${table} `)) ?? '';

describe('CreateConsentTablesMigration.up', () => {
  it('creates every table', async () => {
    const { ran, runner } = recorder();
    await new CreateConsentTablesMigration().up(runner);
    for (const t of TABLES) expect(createOf(ran, t)).not.toBe('');
  });

  it('every table has a tenant_id column that is not null, and times are timestamptz', async () => {
    const { ran, runner } = recorder();
    await new CreateConsentTablesMigration().up(runner);
    for (const t of TABLES) expect(createOf(ran, t)).toContain('tenant_id uuid NOT NULL');
    expect(ran.join('\n')).not.toMatch(/\btimestamp\b(?! ?with)|\bdate\b/);
  });

  it('adds the tenant row-level policy to each table AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateConsentTablesMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    for (const t of TABLES) {
      const rls = ran.findIndex((s) => s.includes('ENABLE ROW LEVEL SECURITY') && s.includes(t));
      expect(rls).toBeGreaterThan(at(`CREATE TABLE ${t} `));
      expect(at(`CREATE POLICY "${t}_tenant_isolation"`)).toBeGreaterThan(rls);
    }
  });

  it('consent_notice keeps the version, the language, the summary, the choices, the never-kept note and the full text, one row per tenant, language and version', async () => {
    const { ran, runner } = recorder();
    await new CreateConsentTablesMigration().up(runner);
    const sql = createOf(ran, 'consent_notice');
    for (const col of ['language text NOT NULL', 'version text NOT NULL', 'summary text NOT NULL', 'choices jsonb NOT NULL', 'never_kept_note text NOT NULL', 'full_text text NOT NULL', 'published_at timestamptz NOT NULL']) expect(sql).toContain(col);
    expect(sql).toContain('UNIQUE (tenant_id, language, version)');
  });

  it('consent_record holds one row per choice: only the three choices, one owner (customer or registration), the learning record always true', async () => {
    const { ran, runner } = recorder();
    await new CreateConsentTablesMigration().up(runner);
    const sql = createOf(ran, 'consent_record');
    expect(sql).toContain("CHECK (choice IN ('learning-record', 'messages', 'improve-lessons'))");
    expect(sql).toContain('CHECK ((customer_id IS NOT NULL) <> (registration_id IS NOT NULL))');
    expect(sql).toContain("CHECK (choice <> 'learning-record' OR given = true)");
    for (const col of ['given boolean NOT NULL', 'notice_version text NOT NULL', 'language_shown text NOT NULL', 'changed_at timestamptz NOT NULL']) expect(sql).toContain(col);
    expect(ran.join('\n')).toMatch(/CREATE UNIQUE INDEX consent_record_customer_choice ON consent_record \(tenant_id, customer_id, choice\)/);
    expect(ran.join('\n')).toMatch(/CREATE UNIQUE INDEX consent_record_registration_choice ON consent_record \(tenant_id, registration_id, choice\)/);
  });

  it('has no column for a child, an identity document number, or a face or voice recording', async () => {
    const { ran, runner } = recorder();
    await new CreateConsentTablesMigration().up(runner);
    expect(ran.join('\n')).not.toMatch(/child|aadhaar|identity_document|face|voice/i);
  });
});

describe('CreateConsentTablesMigration.down', () => {
  it('undoes up in the reverse order: for each table the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateConsentTablesMigration().down(runner);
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
