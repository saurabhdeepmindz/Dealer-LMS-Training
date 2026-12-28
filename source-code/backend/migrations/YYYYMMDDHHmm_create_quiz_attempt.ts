/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-01
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * Class RTM: ST-CUS06-007-BE-01 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02
 * @class CreateQuizAttemptMigration
 * In plain words: Creates the table quiz_attempt (one row for each attempt of a customer: status, the question count and pass mark copied at the start, and the result columns that the scoring step writes once) with the tenant column, one attempt in progress for each customer (a partial unique index) and the row-level policy (up), and removes it again in the reverse order (down).
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateQuizAttemptMigration {
  /** Creates the table with the tenant column, its checks and unique keys, and the tenant row-level policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE quiz_attempt (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  customer_id uuid NOT NULL,
  status text NOT NULL CHECK (status IN ('in_progress', 'submitted', 'passed', 'not_passed', 'closed')),
  question_count integer NOT NULL CHECK (question_count >= 1),
  pass_mark_pct integer NOT NULL CHECK (pass_mark_pct BETWEEN 1 AND 100),
  language text NOT NULL,
  started_at timestamptz NOT NULL,
  submitted_at timestamptz,
  correct_count integer CHECK (correct_count >= 0),
  wrong_count integer CHECK (wrong_count >= 0),
  skipped_count integer CHECK (skipped_count >= 0),
  passed boolean
)`);
    await db.raw("CREATE UNIQUE INDEX quiz_attempt_one_in_progress ON quiz_attempt (tenant_id, customer_id) WHERE status = 'in_progress'");
    await db.raw('CREATE INDEX quiz_attempt_by_customer ON quiz_attempt (tenant_id, customer_id, started_at)');
    await TenantPolicyBuilder.apply(db, 'quiz_attempt');
  }

  /** The reverse of up, in the reverse order: the policy first, then the table. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'quiz_attempt');
    await db.raw('DROP TABLE IF EXISTS quiz_attempt');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateQuizAttemptMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateQuizAttemptMigration().down(db);
