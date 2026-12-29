/**
 * @file    202612300907_add_progress_completed_at.ts
 * @module  Migrations
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-14
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-CUS-02 section 5a
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_progress_completed_at.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: the time a lesson was first finished; for lessons already done it is the time they were last saved.
 */
import type { StatementRunner } from '@libs/database';
import { withOwnerSight } from './owner-sight.js';

export class AddProgressCompletedAtMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw('ALTER TABLE progress ADD COLUMN completed_at timestamptz');
    await withOwnerSight(db, ['progress'], async () => {
      await db.raw("UPDATE progress SET completed_at = saved_at WHERE state = 'done'");
    });
  }

  async down(db: StatementRunner): Promise<void> {
    await db.raw('ALTER TABLE progress DROP COLUMN completed_at');
  }
}
