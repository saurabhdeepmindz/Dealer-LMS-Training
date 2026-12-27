/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_one_time_code_table.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-12
 * @story US-CUS01-004
 * @contract none
 * @slice 4  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

const TABLES = ['one_time_code'] as const;

const DROPS: Record<string, string> = {
  one_time_code: 'DROP TABLE IF EXISTS one_time_code',
};

/**
 * CreateOneTimeCodeTableMigration: up, down.
 * In plain words: Creates the one-time code table (up) and removes it again (down); it is tenant-owned with a row-level policy.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-004-BE-12
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-12
 * @contract none
 * @dependencies TenantPolicyBuilder.apply (ST-PLT01-001-BE-11)
 */
export class CreateOneTimeCodeTableMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE one_time_code (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  registration_id uuid NOT NULL,
  code_hash text NOT NULL,
  issued_at timestamptz NOT NULL,
  expires_at timestamptz NOT NULL,
  tries integer NOT NULL DEFAULT 0 CHECK (tries >= 0),
  locked_until timestamptz,
  status text NOT NULL CHECK (status IN ('issued', 'used', 'superseded', 'expired', 'locked', 'unsent'))
)`);
    await db.raw('CREATE UNIQUE INDEX one_time_code_one_issued ON one_time_code (tenant_id, registration_id) WHERE status = \\'issued\\'');
    await db.raw('CREATE INDEX one_time_code_latest ON one_time_code (tenant_id, registration_id, issued_at DESC)');
    for (const table of TABLES) await TenantPolicyBuilder.apply(db, table);
  }

  async down(db: StatementRunner): Promise<void> {
    for (const table of [...TABLES].reverse()) {
      await TenantPolicyBuilder.remove(db, table);
      await db.raw(DROPS[table] as string);
    }
  }
}
