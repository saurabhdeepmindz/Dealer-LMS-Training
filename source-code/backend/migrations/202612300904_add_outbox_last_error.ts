/**
 * @file    202612300904_add_outbox_last_error.ts
 * @module  Migrations
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-09
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-PLT-01 section 5a
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_outbox_last_error.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: why the last try of an effect failed, masked; the jobs role may write it.
 */
import type { StatementRunner } from '@libs/database';

export class AddOutboxLastErrorMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw('ALTER TABLE outbox_entry ADD COLUMN last_error varchar(500)');
    await db.raw('GRANT UPDATE (last_error) ON outbox_entry TO dealer_jobs');
  }

  async down(db: StatementRunner): Promise<void> {
    await db.raw('REVOKE UPDATE (last_error) ON outbox_entry FROM dealer_jobs');
    await db.raw('ALTER TABLE outbox_entry DROP COLUMN last_error');
  }
}
