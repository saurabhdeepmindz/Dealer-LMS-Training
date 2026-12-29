/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_stage_state.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-002-BE-09
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * Class RTM: ST-CUS03-002-BE-09 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class CreateStageStateMigration
 * In plain words: Creates the table of this story (stage_state) with the tenant column, its unique key (one row per tenant, customer and stage) and the row-level policy (up), and removes it again in the reverse order (down).
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateStageStateMigration {
  /** Creates the table that holds the state of each stage for each customer, its unique key and the tenant policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE stage_state (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  customer_id uuid NOT NULL,
  stage_id uuid NOT NULL,
  state text NOT NULL CHECK (state IN ('locked', 'open', 'done')),
  done_at timestamptz,
  updated_at timestamptz NOT NULL,
  CHECK ((state = 'done') = (done_at IS NOT NULL))
)`);
    await db.raw('CREATE UNIQUE INDEX stage_state_one_per_stage ON stage_state (tenant_id, customer_id, stage_id)');
    await TenantPolicyBuilder.apply(db, 'stage_state');
  }

  /** The reverse of up, in the reverse order. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'stage_state');
    await db.raw('DROP TABLE IF EXISTS stage_state');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateStageStateMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateStageStateMigration().down(db);
