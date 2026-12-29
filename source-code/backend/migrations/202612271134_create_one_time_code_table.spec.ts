/**
 * @file    202612271134_create_one_time_code_table.spec.ts
 * @module  Migrations
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: Creates the one-time code table (up) and removes it again (down); it is tenant-owned with a row-level policy. Tested as SQL text with a recording runner (no database here).
 */
import { describe, expect, it } from 'vitest';
import { CreateOneTimeCodeTableMigration } from './202612271134_create_one_time_code_table.js';

const TABLES = ['one_time_code'];
const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};
const createOf = (ran: string[], table: string): string => ran.find((s) => s.startsWith(`CREATE TABLE ${table} `)) ?? '';

describe('CreateOneTimeCodeTableMigration.up', () => {
  it('creates every table', async () => {
    const { ran, runner } = recorder();
    await new CreateOneTimeCodeTableMigration().up(runner);
    for (const t of TABLES) expect(createOf(ran, t)).not.toBe('');
  });

  it('every table has a tenant_id column that is not null, and times are timestamptz', async () => {
    const { ran, runner } = recorder();
    await new CreateOneTimeCodeTableMigration().up(runner);
    for (const t of TABLES) expect(createOf(ran, t)).toContain('tenant_id uuid NOT NULL');
    expect(ran.join('\n')).not.toMatch(/\btimestamp\b(?! ?with)|\bdate\b/);
  });

  it('adds the tenant row-level policy to each table AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateOneTimeCodeTableMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    for (const t of TABLES) {
      const rls = ran.findIndex((s) => s.includes('ENABLE ROW LEVEL SECURITY') && s.includes(t));
      expect(rls).toBeGreaterThan(at(`CREATE TABLE ${t} `));
      expect(at(`CREATE POLICY "${t}_tenant_isolation"`)).toBeGreaterThan(rls);
    }
  });

  it('one_time_code keeps only the keyed hash of the code, the times, the tries, the lock and the status', async () => {
    const { ran, runner } = recorder();
    await new CreateOneTimeCodeTableMigration().up(runner);
    const sql = createOf(ran, 'one_time_code');
    for (const col of ['registration_id uuid NOT NULL', 'code_hash text NOT NULL', 'issued_at timestamptz NOT NULL', 'expires_at timestamptz NOT NULL', 'tries integer NOT NULL DEFAULT 0', 'locked_until timestamptz,']) expect(sql).toContain(col);
    expect(sql).toContain("CHECK (status IN ('issued', 'used', 'superseded', 'expired', 'locked', 'unsent'))");
    expect(sql).toContain('CHECK (tries >= 0)');
    expect(sql).not.toMatch(/\bcode text|plain|\botp\b/i);
  });

  it('allows one issued code for a registration at a time, and indexes the latest code', async () => {
    const { ran, runner } = recorder();
    await new CreateOneTimeCodeTableMigration().up(runner);
    expect(ran.join('\n')).toContain("CREATE UNIQUE INDEX one_time_code_one_issued ON one_time_code (tenant_id, registration_id) WHERE status = 'issued'");
    expect(ran.join('\n')).toContain('CREATE INDEX one_time_code_latest ON one_time_code (tenant_id, registration_id, issued_at DESC)');
  });
});

describe('CreateOneTimeCodeTableMigration.down', () => {
  it('undoes up in the reverse order: for each table the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateOneTimeCodeTableMigration().down(runner);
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
