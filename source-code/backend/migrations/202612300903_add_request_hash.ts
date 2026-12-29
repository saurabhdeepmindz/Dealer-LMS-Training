/**
 * @file    202612300903_add_request_hash.ts
 * @module  Migrations
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-08
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-PLT-01 section 5a
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_request_hash.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: the hash of the request is kept with the first answer, so a reused key with another request is seen.
 */
import type { StatementRunner } from '@libs/database';

export class AddRequestHashMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw('ALTER TABLE idempotency_record ADD COLUMN request_hash char(64)');
  }

  async down(db: StatementRunner): Promise<void> {
    await db.raw('ALTER TABLE idempotency_record DROP COLUMN request_hash');
  }
}
