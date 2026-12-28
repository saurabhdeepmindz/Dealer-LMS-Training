/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_answer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-02
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * Class RTM: ST-CUS06-007-BE-02 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02
 * @class CreateQuizAnswerMigration
 * In plain words: Creates the table quiz_answer (one row for each question of an attempt, made empty at the draw: the question version, the number on the screen and the option chosen; the right option is not stored here) with the tenant column, its checks, one row for each question of an attempt and the row-level policy (up), and removes it again in the reverse order (down).
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateQuizAnswerMigration {
  /** Creates the table with the tenant column, its checks and unique keys, and the tenant row-level policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE quiz_answer (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  attempt_id uuid NOT NULL,
  question_id uuid NOT NULL,
  question_version integer NOT NULL CHECK (question_version >= 1),
  number integer NOT NULL CHECK (number >= 1),
  option_chosen smallint CHECK (option_chosen IN (1, 2, 3)),
  skipped boolean NOT NULL DEFAULT false,
  answered_at timestamptz
)`);
    await db.raw('CREATE UNIQUE INDEX quiz_answer_one_per_question ON quiz_answer (tenant_id, attempt_id, question_id)');
    await db.raw('CREATE INDEX quiz_answer_by_attempt ON quiz_answer (tenant_id, attempt_id, number)');
    await TenantPolicyBuilder.apply(db, 'quiz_answer');
  }

  /** The reverse of up, in the reverse order: the policy first, then the table. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'quiz_answer');
    await db.raw('DROP TABLE IF EXISTS quiz_answer');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateQuizAnswerMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateQuizAnswerMigration().down(db);
