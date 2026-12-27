/**
 * @file    YYYYMMDDHHmm_create_audit_entry.ts
 * @module  Migrations
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_audit_entry.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-10
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CreateAuditEntryMigration: up, down. Audit: tamper-evident entries. In plain words: Creates the database table for audit entry (up) and removes it again (down).
 */

import { TenantPolicyBuilder } from '@libs/database';
import type { StatementRunner } from '@libs/database';

/**
 * CreateAuditEntryMigration: up, down. Audit: tamper-evident entries.
 * In plain words: Creates the database table for audit entry (up) and removes it again (down).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-10
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-10
 * @contract none
 * @ac       AC-US-PLT01-012-01
 * @ac       AC-US-PLT01-012-02
 * @dependencies TenantPolicyBuilder.apply
 */
export class CreateAuditEntryMigration {
  /** Creates the table (one row per event, a chain per tenant), the triggers that make it append only, the index, and the tenant row-level policy. */
  async up(db: StatementRunner): Promise<void> {
    await db.raw(`CREATE TABLE audit_entry (
  id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  unit_id uuid,
  kind varchar(16) NOT NULL CHECK (kind IN ('action', 'refusal', 'sign-in', 'session-end', 'privilege')),
  actor_id varchar(64) NOT NULL,
  what varchar(1000) NOT NULL,
  result varchar(16) NOT NULL CHECK (result IN ('applied', 'refused', 'success', 'failure')),
  occurred_at timestamptz NOT NULL,
  prev_hash char(64) NOT NULL,
  hash char(64) NOT NULL,
  UNIQUE (tenant_id, prev_hash)
)`);
    await db.raw("CREATE FUNCTION audit_entry_append_only() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'audit_entry is append only'; END; $$");
    await db.raw('CREATE TRIGGER audit_entry_no_change BEFORE UPDATE OR DELETE ON audit_entry FOR EACH ROW EXECUTE FUNCTION audit_entry_append_only()');
    await db.raw('CREATE TRIGGER audit_entry_no_truncate BEFORE TRUNCATE ON audit_entry FOR EACH STATEMENT EXECUTE FUNCTION audit_entry_append_only()');
    await db.raw('CREATE INDEX audit_entry_chain ON audit_entry (tenant_id, occurred_at, id)');
    await TenantPolicyBuilder.apply(db, 'audit_entry');
  }

  /** The reverse of up, in the reverse order. */
  async down(db: StatementRunner): Promise<void> {
    await TenantPolicyBuilder.remove(db, 'audit_entry');
    await db.raw('DROP TRIGGER IF EXISTS audit_entry_no_truncate ON audit_entry');
    await db.raw('DROP TRIGGER IF EXISTS audit_entry_no_change ON audit_entry');
    await db.raw('DROP FUNCTION IF EXISTS audit_entry_append_only()');
    await db.raw('DROP TABLE IF EXISTS audit_entry');
  }
}

export const up = (db: StatementRunner): Promise<void> => new CreateAuditEntryMigration().up(db);
export const down = (db: StatementRunner): Promise<void> => new CreateAuditEntryMigration().down(db);
