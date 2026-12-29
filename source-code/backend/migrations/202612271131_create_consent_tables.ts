/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_consent_tables.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-14
 * @story US-CUS01-002
 * @contract none
 * @slice 2  @action new  @kind migration
 */
import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

const TABLES = ['consent_notice', 'consent_record'] as const;

const DROPS: Record<string, string> = {
  consent_notice: 'DROP TABLE IF EXISTS consent_notice',
  consent_record: 'DROP TABLE IF EXISTS consent_record',
};

/**
 * CreateConsentTablesMigration: up, down.
 * In plain words: Creates the consent notice table and the consent record table (up) and removes them again (down); both are tenant-owned with a row-level policy.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-002-BE-14
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-14
 * @contract none
 * @dependencies TenantPolicyBuilder.apply (ST-PLT01-001-BE-11)
 */
export class CreateConsentTablesMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE consent_notice (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  language text NOT NULL,
  version text NOT NULL,
  summary text NOT NULL,
  choices jsonb NOT NULL,
  never_kept_note text NOT NULL,
  full_text text NOT NULL,
  published_at timestamptz NOT NULL,
  UNIQUE (tenant_id, language, version)
)`);
    await db.raw('CREATE INDEX consent_notice_current ON consent_notice (tenant_id, language, published_at DESC)');
    await db.raw(`CREATE TABLE consent_record (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  customer_id uuid,
  registration_id uuid,
  choice text NOT NULL CHECK (choice IN ('learning-record', 'messages', 'improve-lessons')),
  given boolean NOT NULL,
  notice_version text NOT NULL,
  language_shown text NOT NULL,
  changed_at timestamptz NOT NULL,
  CHECK ((customer_id IS NOT NULL) <> (registration_id IS NOT NULL)),
  CHECK (choice <> 'learning-record' OR given = true)
)`);
    await db.raw('CREATE UNIQUE INDEX consent_record_customer_choice ON consent_record (tenant_id, customer_id, choice) WHERE customer_id IS NOT NULL');
    await db.raw('CREATE UNIQUE INDEX consent_record_registration_choice ON consent_record (tenant_id, registration_id, choice) WHERE registration_id IS NOT NULL');
    for (const table of TABLES) await TenantPolicyBuilder.apply(db, table);
  }

  async down(db: StatementRunner): Promise<void> {
    for (const table of [...TABLES].reverse()) {
      await TenantPolicyBuilder.remove(db, table);
      await db.raw(DROPS[table] as string);
    }
  }
}
