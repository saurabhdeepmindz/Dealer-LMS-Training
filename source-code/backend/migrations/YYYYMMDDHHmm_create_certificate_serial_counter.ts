/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate_serial_counter.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-03
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

const TABLE = 'certificate_serial_counter';

/**
 * Class RTM: ST-CUS07-001-BE-03 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-01
 * @class CreateSerialCounterMigration
 * In plain words: Creates the serial counter table (up) and removes it again (down): one row for each tenant and year (the primary key) that holds the last number given;
 * it is read with a row lock when a serial number is made, so two certificates made at the same moment get two numbers. Tenant-owned, with the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateSerialCounterMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE ${TABLE} (
  tenant_id uuid NOT NULL,
  year integer NOT NULL,
  last_value integer NOT NULL DEFAULT 0 CHECK (last_value >= 0),
  PRIMARY KEY (tenant_id, year)
)`);
    await TenantPolicyBuilder.apply(db, TABLE);
  }

  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, TABLE);
    await db.raw(`DROP TABLE IF EXISTS ${TABLE}`);
  }
}
