/**
 * @file    202612271146_create_job_policies.ts
 * @module  Migrations
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/202612271146_create_job_policies.ts
 * @fix     DEF-PLT-002
 *
 * In plain words: the two jobs that work for every tenant (the outbox dispatcher and the clean-up of repeat-protection
 * records) get their own role, dealer_jobs. It reaches the rows of every tenant in those two tables only: it may claim and
 * close outbox entries (three columns) and delete idempotency records. The role itself is made by docker/db-init.
 */
import type { StatementRunner } from '@libs/database';

const UP = [
  'GRANT SELECT ON outbox_entry TO dealer_jobs',
  'GRANT UPDATE (status, attempts, next_attempt_at) ON outbox_entry TO dealer_jobs',
  'CREATE POLICY outbox_entry_jobs ON outbox_entry TO dealer_jobs USING (true) WITH CHECK (true)',
  'GRANT SELECT, DELETE ON idempotency_record TO dealer_jobs',
  'CREATE POLICY idempotency_record_jobs ON idempotency_record TO dealer_jobs USING (true)',
];

const DOWN = [
  'DROP POLICY IF EXISTS idempotency_record_jobs ON idempotency_record',
  'REVOKE ALL ON idempotency_record FROM dealer_jobs',
  'DROP POLICY IF EXISTS outbox_entry_jobs ON outbox_entry',
  'REVOKE UPDATE (status, attempts, next_attempt_at) ON outbox_entry FROM dealer_jobs',
  'REVOKE ALL ON outbox_entry FROM dealer_jobs',
];

export class CreateJobPoliciesMigration {
  async up(db: StatementRunner): Promise<void> {
    for (const sql of UP) await db.raw(sql);
  }

  async down(db: StatementRunner): Promise<void> {
    for (const sql of DOWN) await db.raw(sql);
  }
}
