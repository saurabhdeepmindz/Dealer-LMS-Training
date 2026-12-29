/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-03
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * Class RTM: ST-CUS06-007-BE-03 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02
 * @class CreateQuizAttemptLessonMigration
 * In plain words: Creates the table quiz_attempt_lesson (the lessons to look at again, written at submit: the lesson id and the number of wrong or skipped questions of it) with the tenant column, one row for each lesson of an attempt and the row-level policy (up), and removes it again in the reverse order (down).
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateQuizAttemptLessonMigration {
  /** Creates the table with the tenant column, its checks and unique keys, and the tenant row-level policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE quiz_attempt_lesson (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  attempt_id uuid NOT NULL,
  lesson_id uuid NOT NULL,
  question_count integer NOT NULL CHECK (question_count >= 1)
)`);
    await db.raw('CREATE UNIQUE INDEX quiz_attempt_lesson_one_per_lesson ON quiz_attempt_lesson (tenant_id, attempt_id, lesson_id)');
    await TenantPolicyBuilder.apply(db, 'quiz_attempt_lesson');
  }

  /** The reverse of up, in the reverse order: the policy first, then the table. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'quiz_attempt_lesson');
    await db.raw('DROP TABLE IF EXISTS quiz_attempt_lesson');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateQuizAttemptLessonMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateQuizAttemptLessonMigration().down(db);
