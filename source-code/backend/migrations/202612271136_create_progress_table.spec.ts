/**
 * @file    202612271136_create_progress_table.spec.ts
 * @module  Migrations
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-12
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: Creates the progress table (up) and removes it again (down); it is tenant-owned with a row-level policy. Tested as SQL text with a recording runner (no database here).
 */
import { describe, expect, it } from 'vitest';
import { CreateProgressMigration } from './202612271136_create_progress_table.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};
const createOf = (ran: string[]): string => ran.find((s) => s.startsWith('CREATE TABLE progress ')) ?? '';

describe('CreateProgressMigration.up', () => {
  it('creates the progress table with a tenant_id that is not null, and times are timestamptz', async () => {
    const { ran, runner } = recorder();
    await new CreateProgressMigration().up(runner);
    expect(createOf(ran)).toContain('tenant_id uuid NOT NULL');
    expect(ran.join('\n')).not.toMatch(/\btimestamp\b(?! ?with)|\bdate\b/);
  });

  it('holds id, customer, lesson, state, tip index and saved time and nothing else', async () => {
    const { ran, runner } = recorder();
    await new CreateProgressMigration().up(runner);
    const sql = createOf(ran);
    for (const col of ['id uuid PRIMARY KEY', 'customer_id uuid NOT NULL', 'lesson_id uuid NOT NULL', 'state text NOT NULL', 'tip_index integer NOT NULL DEFAULT 0', 'saved_at timestamptz NOT NULL']) expect(sql).toContain(col);
    expect(sql).toContain("CHECK (state IN ('seen', 'skipped', 'done'))");
    expect(sql).toContain('CHECK (tip_index >= 0)');
    expect(sql).not.toMatch(/mobile|name|score|reward/i);
  });

  it('keeps one row per tenant, customer and lesson, and indexes the read by customer and the retention by time', async () => {
    const { ran, runner } = recorder();
    await new CreateProgressMigration().up(runner);
    const all = ran.join('\n');
    expect(all).toContain('CREATE UNIQUE INDEX progress_one_per_lesson ON progress (tenant_id, customer_id, lesson_id)');
    expect(all).toContain('CREATE INDEX progress_saved ON progress (tenant_id, saved_at)');
  });

  it('adds the tenant row-level policy AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateProgressMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    const rls = ran.findIndex((s) => s.includes('ENABLE ROW LEVEL SECURITY') && s.includes('progress'));
    expect(rls).toBeGreaterThan(at('CREATE TABLE progress '));
    expect(at('CREATE POLICY "progress_tenant_isolation"')).toBeGreaterThan(rls);
  });
});

describe('CreateProgressMigration.down', () => {
  it('undoes up in the reverse order: the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateProgressMigration().down(runner);
    const drop = ran.findIndex((s) => s === 'DROP TABLE IF EXISTS progress');
    const policy = ran.findIndex((s) => s.includes('DROP POLICY IF EXISTS') && s.includes('"progress_tenant_isolation"'));
    expect(drop).toBeGreaterThan(-1);
    expect(policy).toBeGreaterThan(-1);
    expect(policy).toBeLessThan(drop);
    expect(ran[ran.length - 1]).toBe('DROP TABLE IF EXISTS progress');
  });
});
