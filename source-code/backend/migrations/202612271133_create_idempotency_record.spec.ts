/**
 * @file    202612271133_create_idempotency_record.spec.ts
 * @module  Migrations
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-07
 * @tc      TC-PLT01-005-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the table that holds the first answer of a repeated action: unique on tenant, caller, route and key,
 * with the tenant row-level policy, and a down step that undoes it in the reverse order. No database runs here: the
 * statements are recorded and read.
 */
import { describe, expect, it } from 'vitest';
import { CreateIdempotencyRecordMigration } from './202612271133_create_idempotency_record.js';

const recorder = () => {
  const ran: string[] = [];
  return { ran, runner: { async raw(sql: string) { ran.push(sql); } } };
};

describe('CreateIdempotencyRecordMigration.up', () => {
  it('creates the table with the columns of the LLD', async () => {
    const { ran, runner } = recorder();
    await new CreateIdempotencyRecordMigration().up(runner);
    const create = ran.find((s) => s.startsWith('CREATE TABLE idempotency_record')) ?? '';
    for (const col of ['id ', 'tenant_id ', '"key" ', 'route ', 'caller_id ', 'result_status ', 'result_body_ref ', 'created_at ']) expect(create).toContain(col);
    expect(create).toMatch(/tenant_id uuid NOT NULL/);
  });

  it('is unique on tenant, caller, route and key (a second identical request cannot be saved)', async () => {
    const { ran, runner } = recorder();
    await new CreateIdempotencyRecordMigration().up(runner);
    expect(ran.join('\n')).toMatch(/UNIQUE \(tenant_id, caller_id, route, "key"\)/);
  });

  it('has an index on created_at so the purge of old records is cheap', async () => {
    const { ran, runner } = recorder();
    await new CreateIdempotencyRecordMigration().up(runner);
    expect(ran.join('\n')).toMatch(/CREATE INDEX idempotency_record_created_at ON idempotency_record \(created_at\)/);
  });

  it('adds the tenant row-level policy AFTER the table exists (TenantPolicyBuilder)', async () => {
    const { ran, runner } = recorder();
    await new CreateIdempotencyRecordMigration().up(runner);
    const at = (needle: string) => ran.findIndex((s) => s.includes(needle));
    expect(at('CREATE TABLE')).toBeGreaterThanOrEqual(0);
    expect(at('ENABLE ROW LEVEL SECURITY')).toBeGreaterThan(at('CREATE TABLE'));
    expect(at('CREATE POLICY "idempotency_record_tenant_isolation"')).toBeGreaterThan(at('ENABLE ROW LEVEL SECURITY'));
  });

  it('has no date arithmetic of its own: the time is set by the database (now())', async () => {
    const { ran, runner } = recorder();
    await new CreateIdempotencyRecordMigration().up(runner);
    expect(ran.join('\n')).toMatch(/created_at timestamptz NOT NULL DEFAULT now\(\)/);
  });
});

describe('CreateIdempotencyRecordMigration.down', () => {
  it('undoes up in the reverse order: the policy first, then the table', async () => {
    const { ran, runner } = recorder();
    await new CreateIdempotencyRecordMigration().down(runner);
    expect(ran[0]).toContain('DROP POLICY IF EXISTS');
    expect(ran[ran.length - 1]).toBe('DROP TABLE IF EXISTS idempotency_record');
  });
});
