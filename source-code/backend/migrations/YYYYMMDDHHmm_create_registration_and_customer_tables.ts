/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_registration_and_customer_tables.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-14
 * @story US-CUS01-003
 * @contract none
 * @slice 3  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

const TABLES = ['registration', 'customer'] as const;

const DROPS: Record<string, string> = {
  registration: 'DROP TABLE IF EXISTS registration',
  customer: 'DROP TABLE IF EXISTS customer',
};

/**
 * CreateRegistrationAndCustomerTablesMigration: up, down.
 * In plain words: Creates the registration table and the customer table (up) and removes them again (down); both are tenant-owned with a row-level policy.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-003-BE-14
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-14
 * @contract none
 * @dependencies TenantPolicyBuilder.apply (ST-PLT01-001-BE-11)
 */
export class CreateRegistrationAndCustomerTablesMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE registration (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  handle_hash text NOT NULL,
  dealer_id uuid NOT NULL,
  device_kind text NOT NULL CHECK (device_kind IN ('kiosk', 'phone')),
  language text NOT NULL,
  name_encrypted text NOT NULL,
  mobile_encrypted text NOT NULL,
  mobile_hash text NOT NULL,
  customer_id uuid,
  status text NOT NULL CHECK (status IN ('new', 'code-requested', 'used')),
  created_at timestamptz NOT NULL,
  UNIQUE (tenant_id, handle_hash)
)`);
    await db.raw('CREATE UNIQUE INDEX registration_open_mobile ON registration (tenant_id, mobile_hash) WHERE status <> \'used\'');
    await db.raw(`CREATE TABLE customer (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  customer_code text NOT NULL,
  dealer_id uuid NOT NULL,
  name_encrypted text NOT NULL,
  mobile_encrypted text NOT NULL,
  mobile_hash text NOT NULL,
  language text NOT NULL,
  created_at timestamptz NOT NULL,
  UNIQUE (tenant_id, mobile_hash),
  UNIQUE (tenant_id, customer_code)
)`);
    for (const table of TABLES) await TenantPolicyBuilder.apply(db, table);
  }

  async down(db: StatementRunner): Promise<void> {
    for (const table of [...TABLES].reverse()) {
      await TenantPolicyBuilder.remove(db, table);
      await db.raw(DROPS[table] as string);
    }
  }
}
