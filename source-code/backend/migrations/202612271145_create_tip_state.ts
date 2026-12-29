/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tip_state.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-004-BE-06
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * Class RTM: ST-CUS03-004-BE-06 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class CreateTipStateMigration
 * In plain words: Creates the table of this story (tip_state) with the tenant column, its unique key (one row per tenant, customer, lesson and tip) and the row-level policy (up), and removes it again in the reverse order (down).
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTipStateMigration {
  /** Creates the table that holds whether each tip was seen or skipped by each customer, its unique key and the tenant policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE tip_state (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  customer_id uuid NOT NULL,
  lesson_id uuid NOT NULL,
  tip_index integer NOT NULL CHECK (tip_index >= 0),
  state text NOT NULL CHECK (state IN ('seen', 'skipped')),
  updated_at timestamptz NOT NULL
)`);
    await db.raw('CREATE UNIQUE INDEX tip_state_one_per_tip ON tip_state (tenant_id, customer_id, lesson_id, tip_index)');
    await TenantPolicyBuilder.apply(db, 'tip_state');
  }

  /** The reverse of up, in the reverse order. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'tip_state');
    await db.raw('DROP TABLE IF EXISTS tip_state');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateTipStateMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateTipStateMigration().down(db);
