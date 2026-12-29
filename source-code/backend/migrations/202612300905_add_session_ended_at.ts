/**
 * @file    202612300905_add_session_ended_at.ts
 * @module  Migrations
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-13
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-PLT-01 section 5a
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_session_ended_at.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: when a session ended, and the right of the jobs role to remove old ended sessions of every tenant.
 * It reads only the columns the removal filters by, never a refresh hash.
 */
import type { StatementRunner } from '@libs/database';
import { withOwnerSight } from './owner-sight.js';

export class AddSessionEndedAtMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw('ALTER TABLE session ADD COLUMN ended_at timestamptz');
    await withOwnerSight(db, ['session'], async () => {
      await db.raw("UPDATE session SET ended_at = last_seen_at WHERE status <> 'active'");
    });
    await db.raw('CREATE INDEX session_ended ON session (ended_at) WHERE ended_at IS NOT NULL');
    await db.raw('GRANT SELECT (tenant_id, ended_at), DELETE ON session TO dealer_jobs');
    await db.raw('CREATE POLICY session_jobs ON session TO dealer_jobs USING (true)');
  }

  async down(db: StatementRunner): Promise<void> {
    await db.raw('DROP POLICY IF EXISTS session_jobs ON session');
    await db.raw('REVOKE ALL ON session FROM dealer_jobs');
    await db.raw('DROP INDEX IF EXISTS session_ended');
    await db.raw('ALTER TABLE session DROP COLUMN ended_at');
  }
}
