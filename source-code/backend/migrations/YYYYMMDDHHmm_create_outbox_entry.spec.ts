/**
 * @file    YYYYMMDDHHmm_create_outbox_entry.spec.ts
 * @module  Migrations
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-08
 * @tc      TC-PLT01-006-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the outbox table (written in the action's transaction, claimed by the worker) with the tenant row-level policy,
 * and a down step that undoes it in the reverse order. The statements are recorded and read; no database runs here.
 */
import { describe, expect, it } from 'vitest';
import { CreateOutboxEntryMigration } from './YYYYMMDDHHmm_create_outbox_entry.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};

describe('CreateOutboxEntryMigration', () => {
  it('creates the table with the columns of the LLD and the three statuses', async () => {
    const { ran, runner } = recorder();
    await new CreateOutboxEntryMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE outbox_entry')) ?? '';
    for (const col of ['id ', 'tenant_id ', 'effect ', 'payload ', 'status ', 'attempts ', 'next_attempt_at ', 'created_at ']) expect(create).toContain(col);
    expect(create).toMatch(/CHECK \(status IN \('new', 'done', 'failed'\)\)/);
    expect(create).toMatch(/payload jsonb NOT NULL/);
  });

  it('has an index for the worker: new entries by the time they are due', async () => {
    const { ran, runner } = recorder();
    await new CreateOutboxEntryMigration().up(runner);
    expect(ran.join('\n')).toMatch(/CREATE INDEX outbox_entry_due ON outbox_entry \(next_attempt_at\) WHERE status = 'new'/);
  });

  it('adds the tenant row-level policy after the table exists', async () => {
    const { ran, runner } = recorder();
    await new CreateOutboxEntryMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TABLE'));
    expect(at('CREATE POLICY "outbox_entry_tenant_isolation"')).toBeGreaterThan(at('ENABLE ROW LEVEL SECURITY'));
  });

  it('down undoes up in the reverse order: the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateOutboxEntryMigration().down(runner);
    expect(ran[0]).toContain('DROP POLICY IF EXISTS');
    expect(ran.at(-1)).toBe('DROP TABLE IF EXISTS outbox_entry');
  });
});
