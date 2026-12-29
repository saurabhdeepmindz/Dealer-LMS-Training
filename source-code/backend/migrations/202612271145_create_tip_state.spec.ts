/**
 * @file    202612271145_create_tip_state.spec.ts
 * @module  Migrations
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the table that holds whether each tip was seen or skipped by each customer has the columns of the LLD, no personal column, one row per tenant, customer, lesson and tip, and the tenant row-level policy; the down step undoes it in the reverse order. The statements are recorded and read; no database runs here.
 */
import { describe, expect, it } from 'vitest';
import { CreateTipStateMigration, down, up } from './202612271145_create_tip_state.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};

describe('CreateTipStateMigration', () => {
  it('creates the table with the columns of the LLD and nothing personal', async () => {
    const { ran, runner } = recorder();
    await new CreateTipStateMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE tip_state')) ?? '';
    for (const col of ['id ', 'tenant_id ', 'customer_id ', 'lesson_id ', 'tip_index ', 'state ', 'updated_at ']) expect(create).toContain(col);
    expect(create).not.toMatch(/mobile|name|phone|email|reaction/i);
    expect(create).toMatch(/tenant_id uuid NOT NULL/);
  });

  it('checks that a tip is seen or skipped and that the tip number is not negative', async () => {
    const { ran, runner } = recorder();
    await new CreateTipStateMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE tip_state')) ?? '';
    expect(create).toMatch(/CHECK \(state IN \('seen', 'skipped'\)\)/);
    expect(create).toMatch(/CHECK \(tip_index >= 0\)/);
  });

  it('keeps one row per tenant, customer, lesson and tip', async () => {
    const { ran, runner } = recorder();
    await new CreateTipStateMigration().up(runner);
    expect(ran.some((s) => /CREATE UNIQUE INDEX tip_state_one_per_tip ON tip_state \(tenant_id, customer_id, lesson_id, tip_index\)/.test(s))).toBe(true);
  });

  it('adds the tenant row-level policy after the table exists', async () => {
    const { ran, runner } = recorder();
    await new CreateTipStateMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TABLE'));
    expect(at('CREATE POLICY "tip_state_tenant_isolation"')).toBeGreaterThan(at('ENABLE ROW LEVEL SECURITY'));
  });

  it('down undoes up in the reverse order: the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateTipStateMigration().down(runner);
    expect(ran[0]).toContain('DROP POLICY IF EXISTS');
    expect(ran.at(-1)).toBe('DROP TABLE IF EXISTS tip_state');
  });

  it('exports up and down for the migration runner', async () => {
    const a = recorder();
    await up(a.runner);
    const b = recorder();
    await down(b.runner);
    expect([a.ran.length > 0, b.ran.at(-1)]).toEqual([true, 'DROP TABLE IF EXISTS tip_state']);
  });
});
