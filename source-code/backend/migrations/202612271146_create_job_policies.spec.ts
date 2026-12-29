/**
 * @file    202612271146_create_job_policies.spec.ts
 * @module  Migrations
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: the jobs role is given two tables and no more. Checked as text; the rights themselves are proven on a
 * real database in tests/integration/jobs-role.int.ts.
 */
import { describe, expect, it } from 'vitest';
import { CreateJobPoliciesMigration } from './202612271146_create_job_policies.js';

const statements = async (step: 'up' | 'down'): Promise<string[]> => {
  const ran: string[] = [];
  await new CreateJobPoliciesMigration()[step]({ raw: async (sql: string) => void ran.push(sql) });
  return ran;
};

describe('CreateJobPoliciesMigration', () => {
  it('names only outbox_entry and idempotency_record, and only the role dealer_jobs', async () => {
    for (const sql of [...(await statements('up')), ...(await statements('down'))]) {
      expect(sql).toMatch(/\bON (outbox_entry|idempotency_record)\b/);
      expect(sql).toMatch(/dealer_jobs|DROP POLICY IF EXISTS \w+_jobs/);
      expect(sql).not.toMatch(/BYPASSRLS|GRANT ALL|INSERT/i);
    }
  });

  it('down drops both policies and takes the rights back', async () => {
    const down = (await statements('down')).join('\n');
    expect(down).toContain('DROP POLICY IF EXISTS outbox_entry_jobs');
    expect(down).toContain('DROP POLICY IF EXISTS idempotency_record_jobs');
    expect(down).toContain('REVOKE ALL ON outbox_entry FROM dealer_jobs');
    expect(down).toContain('REVOKE ALL ON idempotency_record FROM dealer_jobs');
  });
});
