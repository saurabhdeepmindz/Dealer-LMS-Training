/**
 * @file    YYYYMMDDHHmm_create_idempotency_record.ts
 * @module  Migrations
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_idempotency_record.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-005-BE-07
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CreateIdempotencyRecordMigration: up, down. Status steps, repeated actions and threat notes. In plain words: Creates the database table for idempotency record (up) and removes it again (down).
 */

import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * CreateIdempotencyRecordMigration: up, down. Status steps, repeated actions and threat notes.
 * In plain words: Creates the database table for idempotency record (up) and removes it again (down).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-005-BE-07
 * @story    US-PLT01-005
 * @subtask  ST-PLT01-005-BE-07
 * @contract none
 * @ac       AC-US-PLT01-005-02
 * @dependencies TenantPolicyBuilder.apply
 */
export class CreateIdempotencyRecordMigration {
  /** Creates the table (unique on tenant, caller, route and key), the index for the purge, and the tenant row-level policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE idempotency_record (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  "key" varchar(128) NOT NULL,
  route varchar(512) NOT NULL,
  caller_id uuid NOT NULL,
  result_status smallint NOT NULL,
  result_body_ref varchar(256) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, caller_id, route, "key")
)`);
    await db.raw('CREATE INDEX idempotency_record_created_at ON idempotency_record (created_at)');
    await TenantPolicyBuilder.apply(db, 'idempotency_record');
  }

  /** The reverse of up, in the reverse order. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'idempotency_record');
    await db.raw('DROP TABLE IF EXISTS idempotency_record');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateIdempotencyRecordMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateIdempotencyRecordMigration().down(db);
