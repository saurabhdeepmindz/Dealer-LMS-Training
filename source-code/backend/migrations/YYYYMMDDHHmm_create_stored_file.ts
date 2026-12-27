/**
 * @file    YYYYMMDDHHmm_create_stored_file.ts
 * @module  Migrations
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_stored_file.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-10
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CreateStoredFileMigration: up, down. Files: checked by content, kept safe, changes detected. In plain words: Creates the database table for stored file (up) and removes it again (down).
 */

import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * CreateStoredFileMigration: up, down. Files: checked by content, kept safe, changes detected.
 * In plain words: Creates the database table for stored file (up) and removes it again (down).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-10
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-10
 * @contract none
 * @ac       AC-US-PLT01-004-02
 * @dependencies TenantPolicyBuilder.apply
 */
export class CreateStoredFileMigration {
  /** Creates the table that holds the reference of a stored file (never the bytes), and the tenant policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE stored_file (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  storage_key varchar(160) NOT NULL UNIQUE,
  kind varchar(8) NOT NULL,
  size bigint NOT NULL CHECK (size > 0),
  checksum char(64) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
)`);
    await TenantPolicyBuilder.apply(db, 'stored_file');
  }

  /** The reverse of up, in the reverse order. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'stored_file');
    await db.raw('DROP TABLE IF EXISTS stored_file');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateStoredFileMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateStoredFileMigration().down(db);
