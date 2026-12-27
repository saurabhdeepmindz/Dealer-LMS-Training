/**
 * @file    YYYYMMDDHHmm_create_outbox_entry.ts
 * @module  Migrations
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_outbox_entry.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-006-BE-08
 * @story   US-PLT01-006
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CreateOutboxEntryMigration: up, down. All-or-nothing actions and effects after commit. In plain words: Creates the database table for outbox entry (up) and removes it again (down).
 */

import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * CreateOutboxEntryMigration: up, down. All-or-nothing actions and effects after commit.
 * In plain words: Creates the database table for outbox entry (up) and removes it again (down).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-006 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-006-BE-08
 * @story    US-PLT01-006
 * @subtask  ST-PLT01-006-BE-08
 * @contract none
 * @ac       AC-US-PLT01-006-02
 * @dependencies TenantPolicyBuilder.apply
 */
export class CreateOutboxEntryMigration {
  /** Creates the outbox table (written in the action's transaction, claimed by the worker), the index for the worker, and the tenant policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE outbox_entry (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  effect varchar(64) NOT NULL,
  payload jsonb NOT NULL,
  status varchar(8) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'done', 'failed')),
  attempts integer NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  next_attempt_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
)`);
    await db.raw("CREATE INDEX outbox_entry_due ON outbox_entry (next_attempt_at) WHERE status = 'new'");
    await TenantPolicyBuilder.apply(db, 'outbox_entry');
  }

  /** The reverse of up, in the reverse order. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'outbox_entry');
    await db.raw('DROP TABLE IF EXISTS outbox_entry');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateOutboxEntryMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateOutboxEntryMigration().down(db);
