/**
 * @file    YYYYMMDDHHmm_create_stage_state.spec.ts
 * @module  Migrations
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the table that holds the state of each stage for each customer (locked, open or done, with the finish time) has the columns of the LLD, no personal column, one row per tenant, customer and stage, and the tenant row-level policy; the down step undoes it in the reverse order. The statements are recorded and read; no database runs here.
 */
import { describe, expect, it } from 'vitest';
import { CreateStageStateMigration, down, up } from './YYYYMMDDHHmm_create_stage_state.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};

describe('CreateStageStateMigration', () => {
  it('creates the table with the columns of the LLD and nothing personal', async () => {
    const { ran, runner } = recorder();
    await new CreateStageStateMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE stage_state')) ?? '';
    for (const col of ['id ', 'tenant_id ', 'customer_id ', 'stage_id ', 'state ', 'done_at ', 'updated_at ']) expect(create).toContain(col);
    expect(create).not.toMatch(/mobile|name|phone|email/i);
    expect(create).toMatch(/tenant_id uuid NOT NULL/);
  });

  it('checks the three states and ties a finish time to a done stage', async () => {
    const { ran, runner } = recorder();
    await new CreateStageStateMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE stage_state')) ?? '';
    expect(create).toMatch(/CHECK \(state IN \('locked', 'open', 'done'\)\)/);
    expect(create).toMatch(/CHECK \(\(state = 'done'\) = \(done_at IS NOT NULL\)\)/);
  });

  it('keeps one row per tenant, customer and stage', async () => {
    const { ran, runner } = recorder();
    await new CreateStageStateMigration().up(runner);
    expect(ran.some((s) => /CREATE UNIQUE INDEX stage_state_one_per_stage ON stage_state \(tenant_id, customer_id, stage_id\)/.test(s))).toBe(true);
  });

  it('adds the tenant row-level policy after the table exists', async () => {
    const { ran, runner } = recorder();
    await new CreateStageStateMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TABLE'));
    expect(at('CREATE POLICY "stage_state_tenant_isolation"')).toBeGreaterThan(at('ENABLE ROW LEVEL SECURITY'));
  });

  it('down undoes up in the reverse order: the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateStageStateMigration().down(runner);
    expect(ran[0]).toContain('DROP POLICY IF EXISTS');
    expect(ran.at(-1)).toBe('DROP TABLE IF EXISTS stage_state');
  });

  it('exports up and down for the migration runner', async () => {
    const a = recorder();
    await up(a.runner);
    const b = recorder();
    await down(b.runner);
    expect([a.ran.length > 0, b.ran.at(-1)]).toEqual([true, 'DROP TABLE IF EXISTS stage_state']);
  });
});
