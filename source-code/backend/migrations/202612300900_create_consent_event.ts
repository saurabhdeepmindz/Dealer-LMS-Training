/**
 * @file    202612300900_create_consent_event.ts
 * @module  Migrations
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-16
 * @status  built
 * @since   2026-12-30
 * @lld     LLD-EPIC-CUS-01 section 5a
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_consent_event.ts
 * @fix     DEF-PLT-013
 *
 * In plain words: the insert-only history of consent choices. The choices in force are copied in as its first entries; the
 * application role may only read and add.
 */
import { PLATFORM_TENANT_ID, TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';
import { withOwnerSight } from './owner-sight.js';

export class CreateConsentEventMigration {
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE consent_event (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL CONSTRAINT consent_event_real_tenant CHECK (tenant_id <> '${PLATFORM_TENANT_ID}'),
  customer_id uuid,
  registration_id uuid,
  choice text NOT NULL CHECK (choice IN ('learning-record', 'messages', 'improve-lessons')),
  given boolean NOT NULL,
  notice_version text NOT NULL,
  language_shown text NOT NULL,
  channel text CHECK (channel IN ('kiosk', 'phone')),
  changed_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((customer_id IS NOT NULL) <> (registration_id IS NOT NULL))
)`);
    await db.raw('CREATE INDEX consent_event_customer ON consent_event (tenant_id, customer_id, changed_at) WHERE customer_id IS NOT NULL');
    await db.raw('CREATE INDEX consent_event_registration ON consent_event (tenant_id, registration_id) WHERE registration_id IS NOT NULL');
    await withOwnerSight(db, ['consent_record'], async () => {
      await db.raw(`INSERT INTO consent_event (id, tenant_id, customer_id, registration_id, choice, given, notice_version, language_shown, changed_at)
  SELECT gen_random_uuid(), tenant_id, customer_id, registration_id, choice, given, notice_version, language_shown, changed_at FROM consent_record`);
    });
    await TenantPolicyBuilder.apply(db, 'consent_event');
    await db.raw('REVOKE UPDATE, DELETE, TRUNCATE ON consent_event FROM dealer_app');
  }

  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'consent_event');
    await db.raw('DROP TABLE IF EXISTS consent_event');
  }
}
