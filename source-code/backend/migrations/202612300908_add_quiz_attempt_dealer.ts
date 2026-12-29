/**
 * @file    202612300908_add_quiz_attempt_dealer.ts
 * @module  Migrations
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-21
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-CUS-06 section 5a
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_quiz_attempt_dealer.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: the dealer of an attempt, for dealer reports. Attempts made before have none. The key to the dealer
 * table comes with that table (EPIC-TEN-02).
 */
import type { StatementRunner } from '@libs/database';

export class AddQuizAttemptDealerMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw('ALTER TABLE quiz_attempt ADD COLUMN dealer_id uuid');
    await db.raw('CREATE INDEX quiz_attempt_dealer ON quiz_attempt (tenant_id, dealer_id, started_at)');
  }

  async down(db: StatementRunner): Promise<void> {
    await db.raw('DROP INDEX IF EXISTS quiz_attempt_dealer');
    await db.raw('ALTER TABLE quiz_attempt DROP COLUMN dealer_id');
  }
}
