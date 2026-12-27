/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_progress_table.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-12
 * @story US-CUS02-004
 * @contract none
 * @slice 4  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * CreateProgressMigration: up, down.
 * In plain words: Creates the progress table (up), one row per tenant, customer and lesson, and removes it again (down); it is tenant-owned with a row-level policy.
 *
 * @rtm      epic EPIC-CUS-02 | story US-CUS02-004 | workflow none | frd FR-013.2 | contract none | subtask ST-CUS02-004-BE-12
 * @story    US-CUS02-004
 * @subtask  ST-CUS02-004-BE-12
 * @contract none
 * @dependencies TenantPolicyBuilder.apply (ST-PLT01-001-BE-12)
 */
export class CreateProgressMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE progress (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  customer_id uuid NOT NULL,
  lesson_id uuid NOT NULL,
  state text NOT NULL CHECK (state IN ('seen', 'skipped', 'done')),
  tip_index integer NOT NULL DEFAULT 0 CHECK (tip_index >= 0),
  saved_at timestamptz NOT NULL
)`);
    await db.raw('CREATE UNIQUE INDEX progress_one_per_lesson ON progress (tenant_id, customer_id, lesson_id)');
    await db.raw('CREATE INDEX progress_saved ON progress (tenant_id, saved_at)');
    await TenantPolicyBuilder.apply(db, 'progress');
  }

  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'progress');
    await db.raw('DROP TABLE IF EXISTS progress');
  }
}
